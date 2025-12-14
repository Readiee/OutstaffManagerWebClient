<script setup lang="ts">

import { getProjects, submitProject, type Project } from '@entities/project';
import { getCompanyById, type Company } from '@entities/company';
import { ProjectListPanel } from '@widgets/project-list-panel';
import { ProjectDetailsPanel } from '@widgets/project-details-panel';
import { CompanyHeader } from '@widgets/company-header';
import { ROLES } from '@shared';
import { useCreateDraftProject } from '@features/project/create-draft';
import { deleteProject } from '@features/project/delete';
import { useToast } from 'primevue/usetoast';

const route = useRoute();
const router = useRouter();
const toast = useToast();

const companyId = computed(() => Number(route.params.companyId));
const selectedProjectIdFromQuery = computed(() => {
    const queryProject = route.query.project;
    return queryProject ? Number(queryProject) : null;
});

const company = ref<Company | null>(null);
const projects = ref<Project[]>([]);
const loading = ref(true);
const selectedProjectId = ref<number | null>(null);

const { createDraft, isCreating } = useCreateDraftProject();

const loadData = async (silent: boolean = false) => {
    if (!silent) {
        loading.value = true;
    }
    
    company.value = await getCompanyById(companyId.value);
    if (!company.value) {
        router.replace('/companies');
        return;
    }
    
    // TODO: Передавать параметры фильтрации на backend (params: ProjectQueryParams)
    projects.value = await getProjects({ client_id: companyId.value });
    
    if (selectedProjectIdFromQuery.value) {
        selectedProjectId.value = selectedProjectIdFromQuery.value;
    }
    
    if (!silent) {
        loading.value = false;
    }
};

const handleSelectProject = (projectId: number) => {
    selectedProjectId.value = projectId;
    router.push({ query: { project: projectId } });
};

const handleCreateDraft = async () => {
    if (company.value) {
        const newProject = await createDraft(company.value.id, company.value.name);
        if (newProject) {
            projects.value.unshift(newProject);
            handleSelectProject(newProject.id);
        }
    }
};

const handleSubmitProject = async () => {
    if (!selectedProjectId.value) return;
    
    const result = await submitProject(selectedProjectId.value);
    
    if (result.success) {
        toast.add({
            severity: 'success',
            summary: 'Успешно',
            detail: 'Проект отправлен на согласование',
            life: 3000
        });
        await loadData(true);
    } else if (result.errors) {
        const errorMessages = result.errors.map(e => `${e.field}: ${e.message}`).join('\n');
        toast.add({
            severity: 'error',
            summary: 'Произошла ошибка',
            detail: errorMessages,
            life: 5000
        });
    }
};

const handleDeleteProject = async (projectId: number) => {
    try {
        await deleteProject(projectId);
        toast.add({
            severity: 'success',
            summary: 'Успешно',
            detail: 'Проект удален',
            life: 3000
        });
        if (selectedProjectId.value === projectId) {
            selectedProjectId.value = null;
            router.push({ query: {} });
        }
        await loadData(true);
    } catch (error) {
        toast.add({
            severity: 'error',
            summary: 'Ошибка',
            detail: 'Не удалось удалить проект',
            life: 5000
        });
    }
};

onMounted(loadData);

watch(companyId, () => loadData(false));
watch(selectedProjectIdFromQuery, () => {
    if (selectedProjectIdFromQuery.value === null) {
        selectedProjectId.value = null;
    }
});
</script>

<template>
    <div v-if="loading" class="flex items-center justify-center h-40">
        <ProgressSpinner />
    </div>
    
    <SplitPanelLayout v-else>
        <template v-if="company" #top-panel>
            <CompanyHeader :company="company" />
        </template>
        
        <template #left-panel>
            <ProjectListPanel 
                :projects="projects"
                :selectedProjectId="selectedProjectId"
                :userRole="ROLES.MANAGER"
                :showCreateButton="true"
                @select="handleSelectProject"
                @create="handleCreateDraft"
                @delete="handleDeleteProject"
            />
        </template>
        
        <template #right-panel>
            <ProjectDetailsPanel 
                v-if="selectedProjectId"
                :projectId="selectedProjectId"
                :companyId="company?.id"
                :userRole="ROLES.MANAGER"
                @update-list="() => loadData(true)"
                @submit="handleSubmitProject"
            />
        </template>
    </SplitPanelLayout>
</template>
