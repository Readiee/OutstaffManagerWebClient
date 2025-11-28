<script setup lang="ts">
import type { Project } from '../model/types';
import { type Role, getProjectStatusSeverity } from '@shared';
import { computed } from 'vue';
import ProjectRoleInfo from './ProjectRoleInfo.vue';

const props = defineProps<{
    project: Project;
    variant?: 'default' | 'compact';
    role?: Role;    
}>();

const statusSeverity = computed(() => {
    return getProjectStatusSeverity(props.project.status);
});
</script>

<template>
    <Card class="cursor-pointer h-full">
        <template #title>
            <div class="flex justify-between items-start gap-2">
                <div class="flex flex-col w-full">
                    <span class="text-lg font-semibold leading-6 mb-2 line-clamp-2">{{ project.title }}</span>
                    <div class="text-sm font-medium">{{ project.company }}</div>
                </div>
                <Avatar v-if="project.company" :label="project.company.substring(0, 2).toUpperCase()" shape="circle" class="bg-surface-200 text-surface-600 dark:bg-surface-700 dark:text-surface-200 shrink-0" />
            </div>
        </template>

        <template #subtitle>
            <p class="text-sm line-clamp-3 mb-2">
                {{ project.description }}
            </p>
        </template>

        <template #footer>
            <div class="flex justify-between">
                <ProjectRoleInfo :project="project" :role="role" />
                <TheTag :value="project.status" :severity="statusSeverity" rounded></TheTag>
            </div>
        </template>
    </Card>
</template>

<style scoped>
:deep(.p-card-body) {
    height: 100%;
    display: flex;
    flex-direction: column;
}

:deep(.p-card-footer) {
    margin-top: auto;
}
</style>
