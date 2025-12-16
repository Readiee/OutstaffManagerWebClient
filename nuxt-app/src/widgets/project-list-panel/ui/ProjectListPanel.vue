<script setup lang="ts">
import { onMounted, watch, ref } from 'vue';
import { type Project, type ProjectQueryParams } from '@entities/project';
import { ProjectCard } from '@entities/project';
import { CreateDraftProjectButton } from '@features/project/create-draft';
import { useProjectFilter } from '@features/project/filter';
import { PROJECT_STATUSES, ROLES, type Role, useDragScroll } from '@shared';

const props = defineProps<{
    baseQueryParams?: ProjectQueryParams;
    selectedProjectId?: number | null;
    userRole: Role;
    showCreateButton?: boolean;
    autoSelectFirst?: boolean;
}>();

const emit = defineEmits<{
    (e: 'select', projectId: number): void;
    (e: 'create'): void;
    (e: 'delete', projectId: number): void;
}>();

const { 
    projects, 
    loading,
    searchQuery, 
    sortOrder, 
    statusFilter, 
    fetchProjects 
} = useProjectFilter(() => props.baseQueryParams || ({}));

const sortOptions = [
    { label: 'Сначала новые', value: 'newest' },
    { label: 'Сначала старые', value: 'oldest' },
];

const statusOptions = [
    { label: 'Все', value: null },
    { label: PROJECT_STATUSES.DRAFT, value: PROJECT_STATUSES.DRAFT },
    { label: PROJECT_STATUSES.AWAITING, value: PROJECT_STATUSES.AWAITING },
    { label: PROJECT_STATUSES.APPROVAL, value: PROJECT_STATUSES.APPROVAL },
    { label: PROJECT_STATUSES.ACTIVE, value: PROJECT_STATUSES.ACTIVE },
];

const handleProjectClick = (project: Project) => {
    emit('select', project.id);
};

const canDeleteProject = (project: Project) => {
    return props.userRole === ROLES.MANAGER && project.status === PROJECT_STATUSES.DRAFT;
};

const handleDeleteProject = (projectId: number) => {
    emit('delete', projectId);
};

watch(() => props.baseQueryParams, () => {
    fetchProjects();
}, { deep: true });

onMounted(async () => {
    await fetchProjects();
    if (props.autoSelectFirst && !props.selectedProjectId && projects.value.length > 0) {
        emit('select', projects.value[0].id);
    }
});

defineExpose({
    refresh: fetchProjects
});

const filtersContainer = ref<HTMLElement | null>(null);
const { onMouseDown, onMouseMove, onMouseUp, onMouseLeave } = useDragScroll(filtersContainer);
</script>

<template>
    <div class="flex flex-col h-full overflow-hidden">
        <!-- Fixed Header Section -->
        <div class="p-4 border-b border-surface-200 dark:border-surface-700 shrink-0 bg-surface-50 dark:bg-surface-900">
            <div class="flex items-center justify-between mb-4">
                <h2 class="text-xl font-bold text-surface-900 dark:text-surface-0">Проекты</h2>
                <CreateDraftProjectButton v-if="showCreateButton" @create="emit('create')" />
            </div>
            
            <div class="flex gap-2 mb-3">
                <IconField class="flex-1">
                    <InputIcon class="pi pi-search" />
                    <InputText 
                        v-model="searchQuery" 
                        placeholder="Поиск" 
                        class="w-full"
                    />
                </IconField>
                <Select 
                    v-model="sortOrder" 
                    :options="sortOptions" 
                    optionLabel="label"
                    optionValue="value"
                    class="w-48"
                />
            </div>
            
            <!-- Draggable Filters -->
            <div 
                ref="filtersContainer"
                class="overflow-x-auto pb-1 scrollbar-none select-none"
                style="cursor: grab;"
                @mousedown="onMouseDown"
                @mousemove="onMouseMove"
                @mouseup="onMouseUp"
                @mouseleave="onMouseLeave"
            >
                <SelectButton 
                    v-model="statusFilter" 
                    :options="statusOptions" 
                    optionLabel="label"
                    optionValue="value"
                    :allowEmpty="false"
                    class="whitespace-nowrap pointer-events-auto"
                    size="small"
                />
            </div>
        </div>
        
        <!-- Scrollable Project List -->
        <div class="flex-1 overflow-y-auto p-4 space-y-3 min-h-0">
            <div 
                v-for="project in projects" 
                :key="project.id"
                class="cursor-pointer"
                :class="{ 'ring-2 ring-primary rounded-xl': project.id === selectedProjectId }"
                @click="handleProjectClick(project)"
            >
                <ProjectCard 
                    :project="project" 
                    :role="userRole" 
                    variant="compact"
                    :showDelete="canDeleteProject(project)"
                    @delete="handleDeleteProject"
                />
            </div>
            
            <div v-if="projects.length === 0" class="text-center py-8 text-surface-500">
                Проекты не найдены
            </div>
        </div>
    </div>
</template>

<style scoped>
.scrollbar-none {
    scrollbar-width: none;
    -ms-overflow-style: none;
}
.scrollbar-none::-webkit-scrollbar {
    display: none;
}
</style>
