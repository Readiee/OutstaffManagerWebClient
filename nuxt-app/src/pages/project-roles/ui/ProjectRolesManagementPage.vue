<script setup lang="ts">
import { getProjectRoles, type ProjectRole } from '@entities/project-role';
import { getProjectById, type Project } from '@entities/project';
import { getCompanyById, type Company } from '@entities/company';
import { RoleListPanel } from '@widgets/role-list-panel';
import { RoleDetailsPanel } from '@widgets/role-details-panel';
import { ProjectHeader } from '@widgets/project-header';
import { ROLES, PROJECT_STATUSES } from '@shared';

const route = useRoute();
const router = useRouter();

const companyId = computed(() => Number(route.params.companyId));
const projectId = computed(() => Number(route.params.projectId));
const selectedRoleIdFromQuery = computed(() => {
    const queryRole = route.query.role;
    return queryRole ? Number(queryRole) : null;
});

const company = ref<Company | null>(null);
const project = ref<Project | null>(null);
const isDraft = computed(() => project.value?.status === PROJECT_STATUSES.DRAFT);
const isApproval = computed(() => project.value?.status === PROJECT_STATUSES.APPROVAL);
const roles = ref<ProjectRole[]>([]);
const loading = ref(true);
const selectedRoleId = ref<number | null>(null);

const loadData = async (silent: boolean = false) => {
    if (!silent) {
        loading.value = true;
    }
    
    company.value = await getCompanyById(companyId.value);
    if (!company.value) {
        router.replace('/companies');
        return;
    }
    
    project.value = await getProjectById(projectId.value);
    if (!project.value) {
        router.replace(`/companies/${companyId.value}/projects`);
        return;
    }
    
    roles.value = await getProjectRoles(projectId.value);
    
    if (selectedRoleIdFromQuery.value) {
        selectedRoleId.value = selectedRoleIdFromQuery.value;
    }
    
    if (!silent) {
        loading.value = false;
    }
};

const handleSelectRole = (roleId: number) => {
    selectedRoleId.value = roleId;
    router.push({ query: { role: roleId } });
};

const handleRoleDelete = (roleId: number) => {
    if (selectedRoleId.value === roleId) {
        selectedRoleId.value = null;
        router.replace({ query: { ...route.query, role: undefined } });
    }
};

const handleRolesUpdate = () => {
    loadData(true);
};

onMounted(loadData);

watch(projectId, () => loadData(false));
watch(selectedRoleIdFromQuery, () => {
    if (selectedRoleIdFromQuery.value === null) {
        selectedRoleId.value = null;
    }
});
</script>

<template>
    <div v-if="loading" class="flex items-center justify-center h-40">
        <ProgressSpinner />
    </div>
    
    <SplitPanelLayout min-width="450" v-else>
        <template v-if="project" #top-panel>
            <ProjectHeader :project="project" :company="company" />
        </template>
        
        <template #left-panel>
            <RoleListPanel 
                :roles="roles"
                :selectedRoleId="selectedRoleId"
                :userRole="ROLES.MANAGER"
                :projectId="projectId"
                :showCreateButton="true"
                :isDraft="isDraft"
                @select="handleSelectRole"
                @update="handleRolesUpdate"
                @delete="handleRoleDelete"
            />
        </template>
        
        <template #right-panel>
            <RoleDetailsPanel 
                v-if="selectedRoleId"
                :roleId="selectedRoleId"
                :projectId="projectId"
                :companyId="companyId"
                :userRole="ROLES.MANAGER"
                :isDraft="isDraft"
                :isApproval="isApproval"
                @update="handleRolesUpdate"
            />
            
            <div v-else class="flex items-center justify-center mt-12 text-surface-500">
                Выберите роль для просмотра деталей
            </div>
        </template>
    </SplitPanelLayout>
</template>
