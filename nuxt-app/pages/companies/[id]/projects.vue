<script setup lang="ts">
import { getCompanyById, type Company } from '@entities/company';
import { getProjectsByCompany, type Project } from '@entities/project';
import { getProjectRoles, type ProjectRole } from '@entities/project-role';
import { CompanyHeader } from '@widgets/company-header';
import { ProjectListPanel } from '@widgets/project-list-panel';
import { ProjectDetailsPanel } from '@widgets/project-details-panel';
import { ROLES } from '@shared';

definePageMeta({
    layout: 'default'
});

const route = useRoute();
const companyId = computed(() => Number(route.params.id));
const selectedProjectId = computed({
    get: () => route.query.project ? Number(route.query.project) : undefined,
    set: (val) => {
        navigateTo({ 
            path: route.path, 
            query: val ? { project: val } : {} 
        });
    }
});

const company = ref<Company | null>(null);
const projects = ref<Project[]>([]);
const projectRoles = ref<ProjectRole[]>([]);

const selectedProject = computed(() => 
    projects.value.find(p => p.id === selectedProjectId.value) || null
);

const loadData = async () => {
    company.value = await getCompanyById(companyId.value);
    projects.value = await getProjectsByCompany(companyId.value);
    
    if (selectedProjectId.value) {
        projectRoles.value = await getProjectRoles(selectedProjectId.value);
    }
};

watch(selectedProjectId, async (newId) => {
    if (newId) {
        projectRoles.value = await getProjectRoles(newId);
    } else {
        projectRoles.value = [];
    }
});

const handleSelectProject = (projectId: number) => {
    selectedProjectId.value = projectId;
};

onMounted(loadData);
</script>

<template>
    <SplitPanelLayout>
        <template #top-panel>
            <CompanyHeader v-if="company" :company="company" />
        </template>
        
        <template #left-panel>
            <ProjectListPanel 
                :projects="projects"
                :selectedProjectId="selectedProjectId"
                :userRole="ROLES.MANAGER"
                :showCreateButton="true"
                @select="handleSelectProject"
            />
        </template>
        
        <template #right-panel>
            <ProjectDetailsPanel 
                :project="selectedProject"
                :roles="projectRoles"
            />
        </template>
    </SplitPanelLayout>
</template>
