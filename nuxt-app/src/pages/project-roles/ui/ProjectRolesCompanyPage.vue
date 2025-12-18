<script setup lang="ts">
import { getProjectRoles, type ProjectRole } from '@entities/project-role';
import { getProjectById, type Project } from '@entities/project';
import { RoleListPanel } from '@widgets/role-list-panel';
import { RoleDetailsPanel } from '@widgets/role-details-panel';
import { ProjectHeader } from '@widgets/project-header';
import { ROLES, PROJECT_STATUSES } from '@shared';

const route = useRoute();
const router = useRouter();

const projectId = computed(() => Number(route.params.projectId));
const selectedRoleIdFromQuery = computed(() => {
    const queryRole = route.query.role;
    return queryRole ? Number(queryRole) : null;
});

const project = ref<Project | null>(null);
const isApproval = computed(() => project.value?.status === PROJECT_STATUSES.APPROVAL);
const roles = ref<ProjectRole[]>([]);
const loading = ref(true);
const selectedRoleId = ref<number | null>(null);

const loadData = async (silent: boolean = false) => {
    if (!silent) {
        loading.value = true;
    }
    
    project.value = await getProjectById(projectId.value);
    if (!project.value) {
        router.replace('/projects');
        return;
    }
    
    roles.value = await getProjectRoles(projectId.value);
    
    if (selectedRoleIdFromQuery.value) {
        selectedRoleId.value = selectedRoleIdFromQuery.value;
    } else if (roles.value.length > 0 && !selectedRoleId.value) {
        const firstRole = roles.value[0];
        if (firstRole) {
            selectedRoleId.value = firstRole.id;
            router.replace({ query: { role: firstRole.id } });
        }
    }
    
    if (!silent) {
        loading.value = false;
    }
};

const handleSelectRole = (roleId: number) => {
    selectedRoleId.value = roleId;
    router.push({ query: { role: roleId } });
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
    
    <SplitPanelLayout v-else>
        <template v-if="project" #top-panel>
            <ProjectHeader :project="project" :company="null" />
        </template>
        
        <template #left-panel>
            <RoleListPanel 
                :roles="roles"
                :selectedRoleId="selectedRoleId"
                :userRole="ROLES.COMPANY"
                :projectId="projectId"
                :showCreateButton="false"
                @select="handleSelectRole"
            />
        </template>
        
        <template #right-panel>
            <RoleDetailsPanel 
                v-if="selectedRoleId && project"
                :roleId="selectedRoleId"
                :projectId="projectId"
                :companyId="project.companyId || 0"
                :userRole="ROLES.COMPANY"
                :isApproval="isApproval"
            />
        </template>
    </SplitPanelLayout>
</template>
