
import { ref, computed, watch, type Ref } from 'vue';
import { getProjectById, type Project } from '@entities/project';
import { getProjectRoles, getEmployeeProjectRoles, getClientProjectRoles, type ProjectRole } from '@entities/project-role';
import { PROJECT_STATUSES, ROLES, type Role, parseDate, formatDate } from '@shared';
import { useUpdateProject } from '@features/project/update';
import { useAddProjectRole } from '@features/project-role/add';


interface UseProjectDetailsProps {
    projectId: Ref<number | undefined>;
    userRole: Ref<Role>;
    companyId: Ref<number | undefined>;
    emit: (event: any, ...args: any[]) => void;
}

export function useProjectDetails({ projectId, userRole, emit }: UseProjectDetailsProps) {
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
    const { addRole, isAdding } = useAddProjectRole();

    // Computed
    const isManager = computed(() => userRole.value === ROLES.MANAGER);
    const isEmployee = computed(() => userRole.value === ROLES.EMPLOYEE);
    const isClient = computed(() => userRole.value === ROLES.COMPANY);

    const isReadonly = computed(() => {
        if (!isManager.value) return true;
        return project.value?.status !== PROJECT_STATUSES.DRAFT;
    });

    const isDraft = computed(() => project.value?.status === PROJECT_STATUSES.DRAFT);

    const allRolesHaveCandidates = computed(() => 
        roles.value.every(r => (r.candidatesCount || 0) > 0)
    );

    const canSubmit = computed(() => isDraft.value && allRolesHaveCandidates.value && roles.value.length > 0);

    // Data Fetching
    const fetchProject = async () => {
        if (!projectId.value) return;
        project.value = await getProjectById(projectId.value);
    };

    const fetchRoles = async () => {
        if (!projectId.value) return;
        
        if (isManager.value) {
            roles.value = await getProjectRoles(projectId.value);
        } else if (isEmployee.value) {
            roles.value = await getEmployeeProjectRoles(projectId.value);
        } else if (isClient.value) {
            roles.value = await getClientProjectRoles(projectId.value);
        }
    };

    const loadData = async () => {
        loading.value = true;
        try {
            await Promise.all([
                fetchProject(),
                fetchRoles()
            ]);
        } finally {
            loading.value = false;
        }
    };

    // Watchers
    watch(projectId, loadData, { immediate: true });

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
            if (data.startDate !== undefined) updatePayload.startDate = data.startDate ? formatDate(data.startDate) : undefined;
            if (data.endDate !== undefined) updatePayload.endDate = data.endDate ? formatDate(data.endDate) : undefined;

            // Check availability
            if (Object.keys(updatePayload).length === 0) return;

            // Remove values that haven't changed to avoid unnecessary requests
            if (updatePayload.title === project.value.title) delete updatePayload.title;
            if (updatePayload.description === project.value.description) delete updatePayload.description;
            
            if (Object.keys(updatePayload).length > 0) {
                const updated = await updateProject(project.value.id, updatePayload);
                if (updated) {
                    project.value = { ...project.value, ...updatePayload } as Project; 
                    fetchProject(); 
                    emit('update-list');
                }
            }
        }
    };

    const handleAddRole = async (roleTitle: string) => {
        if (project.value) {
            const newRole = await addRole(project.value.id, roleTitle);
            if (newRole) {
                rolesLoading.value = true;
                try {
                    await fetchRoles();
                } finally {
                    rolesLoading.value = false;
                }
            }
        }
    };

    const handleRefresh = async () => {
        await loadData();
    };

    return {
        // State
        project,
        roles,
        loading,
        rolesLoading,
        isAddingRole: isAdding,
        
        // Editable Refs
        editableTitle,
        editableDescription,
        editableStartDate,
        editableEndDate,

        // Computed
        isManager,
        isReadonly,
        isDraft,
        canSubmit,
        isEmployee,

        // Methods
        handleUpdate,
        handleAddRole,
        handleRefresh,
    };
}
