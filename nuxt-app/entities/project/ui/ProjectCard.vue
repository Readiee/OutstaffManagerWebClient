<script setup lang="ts">
import type { Project } from '../model/types';
import { computed } from 'vue';
import { pluralizeRoles } from '@shared/lib/pluralize';

const props = defineProps<{
    project: Project;
    variant?: 'default' | 'compact';
    role?: 'Менеджер' | 'Сотрудник' | 'Компания';
}>();

const statusSeverity = computed(() => {
    switch (props.project.status) {
        case 'Черновик': return 'secondary';
        case 'Ожидает': return 'warn';
        case 'Согласование': return 'info';
        case 'Активный': return 'success';
        case 'Завершен': return 'contrast';
        case 'Отменен': return 'danger';
        default: return 'secondary';
    }
});
</script>

<template>
    <Card class="cursor-pointer h-full">
        <template #title>
            <div class="flex justify-between items-start gap-2">
                <div class="flex flex-col w-full">
                    <span class="text-lg font-semibold text-surface-900 dark:text-surface-0 leading-6 mb-2 line-clamp-2">{{ project.title }}</span>
                    <div class="text-sm font-medium text-surface-500 dark:text-surface-400">{{ project.company }}</div>
                </div>
                <Avatar v-if="project.company" :label="project.company.substring(0, 2).toUpperCase()" shape="circle" class="bg-surface-200 text-surface-600 dark:bg-surface-700 dark:text-surface-200 shrink-0" />
            </div>
        </template>

        <template #subtitle>
            <p class="text-sm text-surface-600 dark:text-surface-300 line-clamp-3 mb-2">
                {{ project.description }}
            </p>
        </template>

        <template #footer>
            <div class="flex justify-between">
                <!-- Role-specific content -->
                <div v-if="role === 'Менеджер'" class="flex flex-col gap-1">
                    <span v-if="project.rolesCount" class="text-xs font-medium">{{ pluralizeRoles(project.rolesCount) }}</span>
                    <span v-if="project.createdAt" class="text-xs text-surface-400">Создано: {{ project.createdAt }}</span>
                </div>
                <div v-else-if="role === 'Сотрудник'" class="flex flex-col gap-1">
                    <span v-if="project.role" class="text-sm font-semibold">{{ project.role }}</span>
                </div>
                <div v-else-if="role === 'Компания'" class="flex flex-col gap-1">
                    <span v-if="project.rolesCount" class="text-xs font-medium">{{ pluralizeRoles(project.rolesCount) }}</span>
                </div>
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
