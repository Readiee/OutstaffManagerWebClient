<script setup lang="ts">

import { getCompanyById, type Company } from '@entities/company';
import { ProjectListPanel } from '@widgets/project-list-panel';
import { ProjectDetailsPanel } from '@widgets/project-details-panel';
import { CompanyHeader } from '@widgets/company-header';
import { useCreateDraftProject } from '@features/project/create-draft';
import { deleteProject } from '@features/project/delete';
import { useToast } from 'primevue/usetoast';
import { useSessionStore } from '@entities/session';

const store = useSessionStore();

const route = useRoute();
const router = useRouter();
const toast = useToast();

const sessionStore = useSessionStore();
const userRole = computed(() => sessionStore.user?.role);

const companyId = computed(() => Number(route.params.companyId));
const selectedProjectIdFromQuery = computed(() => {
    const queryProject = route.query.project;
    return queryProject ? Number(queryProject) : null;
});


const company = ref<Company | null>(null);
const loading = ref(true);
const selectedProjectId = ref<number | null>(null);
const projectList = ref();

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
            projectList.value?.refresh();
            handleSelectProject(newProject.id);
        }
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
        projectList.value?.refresh();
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
                ref="projectList"
                :baseQueryParams="{ client_id: companyId }"
                :selectedProjectId="selectedProjectId"
                :userRole="userRole"
                :showCreateButton="true"
                @select="handleSelectProject"
                @create="handleCreateDraft"
                @delete="handleDeleteProject"
            />
        </template>
        
        <template #right-panel>
            <!-- TODO: NOW: remove submit logic to ProjectDetailsPanel -->
            <ProjectDetailsPanel 
                v-if="selectedProjectId"
                :projectId="selectedProjectId"
                :companyId="company?.id"
                :userRole="userRole"
                @update-list="() => loadData(true)"
            />
        </template>
    </SplitPanelLayout>
</template>
