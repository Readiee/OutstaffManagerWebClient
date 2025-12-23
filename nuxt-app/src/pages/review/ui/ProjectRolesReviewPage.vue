<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { getProjectRoles, type ProjectRole } from '@entities/project-role';
import { getProjectById, type Project } from '@entities/project';
import { RoleListPanel } from '@widgets/role-list-panel';
import { RoleDetailsPanel } from '@widgets/role-details-panel';
import { ROLES, PROJECT_STATUSES } from '@shared';
import { getProjectIdByToken } from '@shared/api/approval';
import { setToken } from '@shared/api/token';

const route = useRoute();
const router = useRouter();

const token = route.params.token as string;
const selectedRoleIdFromQuery = computed(() => {
    const queryRole = route.query.role;
    return queryRole ? Number(queryRole) : null;
});

const projectId = ref<number | null>(null);
const project = ref<Project | null>(null);
const roles = ref<ProjectRole[]>([]);
const loading = ref(true);
const selectedRoleId = ref<number | null>(null);
const error = ref<string | null>(null);

const isDraft = computed(() => project.value?.status === PROJECT_STATUSES.DRAFT);
const isApproval = computed(() => project.value?.status === PROJECT_STATUSES.APPROVAL);

const loadData = async (silent: boolean = false) => {
    if (!silent) {
        loading.value = true;
    }
    
    try {
        if (!token) throw new Error('No token');
        
        setToken(token);

        if (!projectId.value) {
            projectId.value = await getProjectIdByToken(token);
        }
        
        if (!projectId.value) throw new Error('No projectId');

        const [fetchedProject, fetchedRoles] = await Promise.all([
            getProjectById(projectId.value),
            getProjectRoles(projectId.value)
        ]);

        project.value = fetchedProject;
        roles.value = fetchedRoles;
        
        if (selectedRoleIdFromQuery.value) {
            selectedRoleId.value = selectedRoleIdFromQuery.value;
        } else if (!selectedRoleId.value && roles.value.length > 0) {
        }
    } catch (e) {
        console.error(e);
        error.value = 'Failed to load data';
    } finally {
        if (!silent) {
            loading.value = false;
        }
    }
};

const handleSelectRole = (roleId: number) => {
    selectedRoleId.value = roleId;
    router.replace({ query: { ...route.query, role: roleId } });
};

onMounted(() => loadData(false));

watch(selectedRoleIdFromQuery, () => {
    if (selectedRoleIdFromQuery.value === null) {
        selectedRoleId.value = null;
    } else {
        selectedRoleId.value = selectedRoleIdFromQuery.value;
    }
});
</script>

<template>
    <div v-if="loading" class="flex items-center justify-center h-40">
        <ProgressSpinner />
    </div>
    <div v-else-if="error" class="flex items-center justify-center h-40 text-red-500">
        {{ error }}
    </div>
    
    <SplitPanelLayout min-width="450" v-else>
        <template #left-panel>
            <RoleListPanel 
                :roles="roles"
                :selectedRoleId="selectedRoleId"
                :userRole="ROLES.COMPANY"
                :projectId="projectId"
                :showCreateButton="false"
                :isDraft="isDraft"
                @select="handleSelectRole"
            />
        </template>
        
        <template #right-panel>
            <RoleDetailsPanel 
                v-if="selectedRoleId && projectId"
                :roleId="selectedRoleId"
                :projectId="projectId"
                :companyId="project?.companyId ?? 0"  
                :userRole="ROLES.COMPANY"
                :isDraft="isDraft"
                :isApproval="isApproval"
                :isReadonly="true"
            />
            
            <div v-else class="flex items-center justify-center mt-12 text-surface-500">
                Выберите роль для просмотра деталей
            </div>
        </template>
    </SplitPanelLayout>
</template>
