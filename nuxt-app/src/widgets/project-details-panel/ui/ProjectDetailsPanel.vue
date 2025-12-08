<script setup lang="ts">
import { getProjectById, type Project } from '@entities/project';
import { getProjectRoles, getEmployeeProjectRoles, getClientProjectRoles, type ProjectRole } from '@entities/project-role';
import { PROJECT_STATUSES, ROLES, type Role } from '@shared';
import { useUpdateProject } from '@features/project/update';
import { useAddProjectRole } from '@features/project-role/add';

// Sub-components
import ProjectHeader from './components/ProjectHeader.vue';
import ProjectEditForm from './components/ProjectEditForm.vue';
import ProjectReadonlyInfo from './components/ProjectReadonlyInfo.vue';
import ProjectRolesManager from './components/ProjectRolesManager.vue';

const props = defineProps<{
    projectId: number;
    companyId?: number;
    userRole: Role;
}>();

const emit = defineEmits<{
    (e: 'submit'): void;
    (e: 'update-list'): void; 
}>();

const project = ref<Project | null>(null);
const roles = ref<ProjectRole[]>([]);
const loading = ref(false);
const rolesLoading = ref(false);

// Editable fields state
const editableTitle = ref('');
const editableDescription = ref('');
const editableStartDate = ref<Date | null>(null);
const editableEndDate = ref<Date | null>(null);

const { updateProject } = useUpdateProject();
const { addRole, isAdding } = useAddProjectRole();

// Computed
const isManager = computed(() => props.userRole === ROLES.MANAGER);
const isEmployee = computed(() => props.userRole === ROLES.EMPLOYEE);
const isClient = computed(() => props.userRole === ROLES.COMPANY);

const isReadonly = computed(() => {
    if (!isManager.value) return true;
    return project.value?.status !== PROJECT_STATUSES.DRAFT;
});

const isDraft = computed(() => project.value?.status === PROJECT_STATUSES.DRAFT);

const allRolesHaveCandidates = computed(() => 
    roles.value.every(r => (r.candidatesCount || 0) > 0)
);

const canSubmit = computed(() => isDraft.value && allRolesHaveCandidates.value && roles.value.length > 0);

// Helpers
const parseDate = (dateStr?: string): Date | null => {
    if (!dateStr) return null;
    const [day, month, year] = dateStr.split('.').map(Number);
    if (!day || !month || !year) return null;
    return new Date(year, month - 1, day);
};

const formatDate = (date: Date): string => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
};

// Data Fetching
const fetchProject = async () => {
    if (!props.projectId) return;
    project.value = await getProjectById(props.projectId);
};

const fetchRoles = async () => {
    if (!props.projectId) return;
    
    if (isManager.value) {
        roles.value = await getProjectRoles(props.projectId);
    } else if (isEmployee.value) {
        roles.value = await getEmployeeProjectRoles(props.projectId);
    } else if (isClient.value) {
        roles.value = await getClientProjectRoles(props.projectId);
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

watch(() => props.projectId, loadData, { immediate: true });

// Sync editable fields
watch(project, (newProject) => {
    if (newProject) {
        editableTitle.value = newProject.title;
        editableDescription.value = newProject.description;
        editableStartDate.value = parseDate(newProject.startDate);
        editableEndDate.value = parseDate(newProject.endDate);
    }
});

const handleUpdate = async (data: { [key: string]: any }) => {
    if (project.value && !isReadonly.value) {
        const updatePayload: Partial<Project> = {};
        
        if (data.title !== undefined) updatePayload.title = data.title;
        if (data.description !== undefined) updatePayload.description = data.description;
        if (data.startDate !== undefined) updatePayload.startDate = data.startDate ? formatDate(data.startDate) : undefined;
        if (data.endDate !== undefined) updatePayload.endDate = data.endDate ? formatDate(data.endDate) : undefined;

        // Check availability
        if (Object.keys(updatePayload).length === 0) return;

        // Filter out unchanged values
        if (updatePayload.title === project.value.title) delete updatePayload.title;
        if (updatePayload.description === project.value.description) delete updatePayload.description;
        
        if (Object.keys(updatePayload).length > 0) {
            const updated = await updateProject(project.value.id, updatePayload);
            if (updated) {
                // Update local project state without full reload
                project.value = { ...project.value, ...updatePayload } as Project; 
                // Doing silent fetch:
                fetchProject(); 
                emit('update-list');
            }
        }
    }
};

const handleUpdateFromForm = (data: { [key: string]: any }) => {
    handleUpdate(data);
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
</script>

<template>
    <div v-if="loading" class="flex items-center justify-center mt-12">
        <ProgressSpinner />
    </div>

    <div v-else-if="project" class="p-6 h-full overflow-y-auto">
        <h2 class="text-xl font-bold text-surface-900 dark:text-surface-0 mb-6">Основная информация</h2>
        
        <ProjectHeader 
            :project="project" 
            :isManager="isManager" 
            :isDraft="isDraft" 
        />
        
        <!-- Editable Fields -->
        <ProjectEditForm 
            v-if="!isReadonly"
            v-model:title="editableTitle"
            v-model:description="editableDescription"
            v-model:startDate="editableStartDate"
            v-model:endDate="editableEndDate"
            @update="handleUpdateFromForm"
        />

        <!-- Readonly View -->
        <ProjectReadonlyInfo 
            v-else
            :project="project"
        />
        
        <Divider class="my-6!"/>
        
        <ProjectRolesManager 
            :roles="roles"
            :userRole="userRole"
            :projectId="project.id"
            :companyId="companyId || project.companyId"
            :isReadonly="isReadonly"
            :isAdding="isAdding"
            :isEmployee="isEmployee"
            :loading="rolesLoading"
            @add-role="handleAddRole"
            @refresh="handleRefresh"
        />
        
        <div v-if="!isReadonly && isDraft" class="mt-8">
             <div v-if="!canSubmit" class="text-center text-sm text-surface-500 mb-2">
                Назначьте кандидатов на все роли перед отправкой проекта на рассмотрение.
            </div>
            <Button 
                label="Отправить на рассмотрение" 
                class="w-full"
                severity="warning"
                :disabled="!canSubmit"
                @click="emit('submit')"
            />
        </div>
    </div>
    
    <div v-else class="p-12 flex items-center justify-center text-surface-500">
        Выберите проект для просмотра деталей
    </div>
</template>
