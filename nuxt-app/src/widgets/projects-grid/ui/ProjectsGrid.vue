<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import { useRouter } from 'vue-router';
import { useSessionStore } from '@entities/session';
import { ROLES, PROJECT_STATUSES } from '@shared';
import { useProjectFilter } from '@features/project/filter';
import { 
    ProjectCard, 
    getManagerProjects, 
    getEmployeeProjects, 
    getClientProjects,
    type Project 
} from '@entities/project';

const sessionStore = useSessionStore();
const userRole = computed(() => sessionStore.user?.role || ROLES.MANAGER);

const router = useRouter();

const projects = ref<Project[]>([]);
const loading = ref(true);

const { 
    searchQuery, 
    sortOrder, 
    statusFilter, 
    filteredProjects 
} = useProjectFilter(projects);

const sortOptions = [
    { label: 'Сначала новые', value: 'newest' },
    { label: 'Сначала старые', value: 'oldest' },
];

const statusOptions = computed(() => [
    { label: `Все`, value: null },
    { label: PROJECT_STATUSES.DRAFT, value: PROJECT_STATUSES.DRAFT },
    { label: PROJECT_STATUSES.AWAITING, value: PROJECT_STATUSES.AWAITING },
    { label: PROJECT_STATUSES.APPROVAL, value: PROJECT_STATUSES.APPROVAL },
    { label: PROJECT_STATUSES.ACTIVE, value: PROJECT_STATUSES.ACTIVE },
]);

const handleProjectClick = (project: Project) => {
    if (userRole.value === ROLES.MANAGER && project.companyId !== null) {
        router.push(`/companies/${project.companyId}/projects?project=${project.id}`);
    } else {
        router.push(`/projects/${project.id}`);
    }
};

const loadProjects = async () => {
    loading.value = true;
    
    switch (userRole.value) {
        case ROLES.MANAGER:
            projects.value = await getManagerProjects();
            break;
        case ROLES.EMPLOYEE:
            projects.value = await getEmployeeProjects();
            break;
        case ROLES.COMPANY:
            projects.value = await getClientProjects();
            break;
        default:
            projects.value = await getEmployeeProjects();
    }
    
    loading.value = false;
};

onMounted(loadProjects);
watch(() => userRole.value, loadProjects);
</script>

<template>
    <div class="h-full flex flex-col">
        <div class="flex flex-col sm:flex-row gap-4 mb-6">
            <IconField class="flex-1">
                <InputIcon class="pi pi-search" />
                <InputText v-model="searchQuery" placeholder="Поиск проектов" class="w-full" />
            </IconField>
            <div class="flex gap-2">
                <Select 
                    v-model="sortOrder" 
                    :options="sortOptions" 
                    optionLabel="label"
                    optionValue="value"
                    class="w-full sm:w-48"
                />
            </div>
        </div>
        
        <SelectButton 
            v-model="statusFilter" 
            :options="statusOptions" 
            optionLabel="label"
            optionValue="value"
            :allowEmpty="false"
            class="mb-6 overflow-x-auto"
        />
        
        <div v-if="loading" class="flex justify-center py-12">
            <ProgressSpinner />
        </div>
        
        <div v-else-if="filteredProjects.length === 0" class="text-center py-12 text-surface-500">
            Проекты не найдены
        </div>
        
        <div v-else class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            <div 
                v-for="project in filteredProjects" 
                :key="project.id"
                class="cursor-pointer"
                @click="handleProjectClick(project)"
            >
                <ProjectCard :project="project" :role="userRole" />
            </div>
        </div>
    </div>
</template>
