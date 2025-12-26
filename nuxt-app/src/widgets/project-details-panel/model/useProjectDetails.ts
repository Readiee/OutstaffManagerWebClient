import { ref, reactive, computed, watch, type Ref } from 'vue';
import { getProjectById, submitProject, rejectProject, type Project, type ProjectValidationError } from '@entities/project';
import { getProjectRoles, type ProjectRole } from '@entities/project-role';
import { PROJECT_STATUSES, ROLES, type Role, parseDate, convertToIsoFormat } from '@shared';
import { approveProjectByToken, rejectProjectByToken } from '@shared/api/approval';
import { useUpdateProject } from '@features/project/update';
import { useToast } from 'primevue/usetoast';


type UseProjectDetailsProps = {
    projectId: Ref<number | undefined>;
    userRole: Ref<Role>;
    companyId: Ref<number | undefined>;
    reviewToken?: Ref<string | undefined>;
    emit: (event: any, ...args: any[]) => void;
}

export function useProjectDetails({ projectId, userRole, reviewToken, emit }: UseProjectDetailsProps) {
    // State
    const project = ref<Project | null>(null);
    const roles = ref<ProjectRole[]>([]);
    const loading = ref(false);
    const rolesLoading = ref(false);

    // Editable fields state
    const editableTitle = ref('');
    const editableDescription = ref('');
    const editableStartDate = ref<Date | null>(null);
    const editableEndDate = ref<Date | null>(null);

    // Hooks
    const { updateProject } = useUpdateProject();
    const toast = useToast();

    // Computed
    const isManager = computed(() => userRole.value === ROLES.MANAGER);
    const isEmployee = computed(() => userRole.value === ROLES.EMPLOYEE);
    const isClient = computed(() => userRole.value === ROLES.COMPANY);

    const isReadonly = computed(() => {
        if (!isManager.value) return true;
        return project.value?.status !== PROJECT_STATUSES.DRAFT;
    });

    const isDraft = computed(() => project.value?.status === PROJECT_STATUSES.DRAFT);
    const isApproval = computed(() => project.value?.status === PROJECT_STATUSES.APPROVAL);

    const allRolesHaveCandidates = computed(() => 
        roles.value.every(r => (r.candidatesCount || 0) > 0)
    );

    const allRolesHaveSelectedCandidates = computed(() => 
        roles.value.length > 0 && roles.value.every(r => !!r.selectedCandidate)
    );

    const canSubmit = computed(() => isDraft.value && allRolesHaveCandidates.value && roles.value.length > 0);
    // const canApprove = computed(() => isApproval.value && allRolesHaveSelectedCandidates.value); TODO: restore later
    const canApprove = computed(() => isApproval.value);

    // Data Fetching
    const fetchProject = async () => {
        if (!projectId.value) return;
        project.value = await getProjectById(projectId.value);
    };

    const fetchRoles = async () => {
        if (!projectId.value) return;
        roles.value = await getProjectRoles(projectId.value, reviewToken?.value);
    };

    const loadData = async (silent: boolean = false) => {
        if (!silent) {
            loading.value = true;
            roles.value = [];
        }
        try {
            await Promise.all([
                fetchProject(),
                fetchRoles()
            ]);
        } finally {
            if (!silent) {
                loading.value = false;
            }
        }
    };

    // Watchers
    watch(projectId, () => loadData(false), { immediate: true });

    // Sync editable fields from project data
    watch(project, (newProject) => {
        if (newProject) {
            editableTitle.value = newProject.title;
            editableDescription.value = newProject.description;
            editableStartDate.value = parseDate(newProject.startDate);
            editableEndDate.value = parseDate(newProject.endDate);
        }
    });

    // Actions
    const handleUpdate = async (data: { [key: string]: any }) => {
        if (project.value && !isReadonly.value) {
            const updatePayload: Partial<Project> = {};
            
            if (data.title !== undefined) updatePayload.title = data.title;
            if (data.description !== undefined) updatePayload.description = data.description;
            if (data.startDate !== undefined) {
                updatePayload.startDate = data.startDate ? convertToIsoFormat(data.startDate) : undefined;
            }
            if (data.endDate !== undefined) {
                updatePayload.endDate = data.endDate ? convertToIsoFormat(data.endDate) : undefined;
            }

            if (Object.keys(updatePayload).length === 0) return;

            if (updatePayload.title === project.value.title) delete updatePayload.title;
            if (updatePayload.description === project.value.description) delete updatePayload.description;
            


            if (Object.keys(updatePayload).length > 0) {
                const updated = await updateProject(project.value.id, updatePayload);
                if (updated) {
                    project.value = updated;
                    emit('update-list');
                }
            }
        }
    };

    const handleRefresh = async () => {
        await loadData(true);
    };

    const handleSubmit = async () => {
        if (!projectId.value) return;

        let result;
        if (reviewToken?.value && !isClient.value) {
            result = await approveProjectByToken(reviewToken.value);
        } else {
            result = await submitProject(projectId.value);
        }

        if (result.success) {
            toast.add({
                severity: 'success',
                summary: 'Успешно',
                detail: 'Проект отправлен на согласование',
                life: 3000
            });
            await loadData(true);
            emit('update-list');
        } else if (result.errors) {
            const errorMessages = result.errors.map((e: ProjectValidationError) => `${e.field}: ${e.message}`).join('\n');
            toast.add({
                severity: 'error',
                summary: 'Произошла ошибка',
                detail: errorMessages,
                life: 5000
            });
        }
    };

    const handleReject = async () => {
        if (!projectId.value) return;

        let result;
        if (reviewToken?.value && !isClient.value) {
            result = await rejectProjectByToken(reviewToken.value);
        } else {
            result = await rejectProject(projectId.value);
        }

        if (result.success) {
            toast.add({
                severity: 'success',
                summary: 'Успешно',
                detail: 'Проект отклонен',
                life: 3000
            });
            await loadData(true);
            emit('update-list');
        } else if (result.errors) {
            const errorMessages = result.errors.map((e: ProjectValidationError) => `${e.field}: ${e.message}`).join('\n');
            toast.add({
                severity: 'error',
                summary: 'Произошла ошибка',
                detail: errorMessages,
                life: 5000
            });
        }
    };

    return {
        state: reactive({
            project,
            roles,
            loading,
            rolesLoading,
        }),
        
        form: reactive({
            title: editableTitle,
            description: editableDescription,
            startDate: editableStartDate,
            endDate: editableEndDate,
        }),

        status: reactive({
            isManager,
            isReadonly,
            isDraft,
            isApproval,
            canSubmit,
            isEmployee,
            isClient,
            canApprove,
        }),

        actions: {
            update: handleUpdate,
            refresh: handleRefresh,
            submit: handleSubmit,
            reject: handleReject,
        }
    };
}
