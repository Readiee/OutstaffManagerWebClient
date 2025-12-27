<script setup lang="ts">
import type { Project } from '@entities/project';
import { formatIsoDate } from '@shared';

defineProps<{
    project: Project;
}>();
</script>

<template>
    <Card class="mb-6 bg-surface-50 dark:bg-surface-800 shadow-none border border-surface-200 dark:border-surface-700">
        <template #content>
            <h3 class="text-lg font-semibold mb-2">{{ project.title }}</h3>
            <p class="text-sm text-surface-600 dark:text-surface-400 mb-4">
                {{ project.description }}
            </p>
            <div class="flex gap-4 text-sm">
                <span v-if="project.startDate">
                    <span class="text-surface-500">Начало:</span>
                    <span class="text-primary font-medium ml-1">{{ formatIsoDate(project.startDate) }}</span>
                </span>
                <span v-if="project.endDate">
                    <span class="text-surface-500">Окончание:</span>
                    <span class="text-primary font-medium ml-1">{{ formatIsoDate(project.endDate) }}</span>
                </span>
            </div>
        </template>
    </Card>
</template>
