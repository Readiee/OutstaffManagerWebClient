<script setup lang="ts">
import type { Project } from '@entities/project';
import { getProjectStatusSeverity, formatIsoDate } from '@shared';
import { type Role, ROLES } from '@shared';

defineProps<{
    project: Project;
    role: Role;
    isDraft: boolean;
}>();
</script>

<template>
    <div class="flex items-center gap-4 mb-6">
        <div class="flex items-center gap-2">
            <span class="text-sm text-surface-600">Статус:</span>
            <TheTag :value="project.status" :severity="getProjectStatusSeverity(project.status)" />
        </div>
        <span class="text-sm text-surface-500">
            Создан: {{ formatIsoDate(project.createdAt) }}
        </span>
        <div v-if="role === ROLES.EMPLOYEE" class="flex items-center gap-2 ml-auto">
            <Avatar 
                v-if="project.company"
                :label="project.company.substring(0, 2).toUpperCase()" 
                size="small"
                shape="circle"
                class="bg-surface-200 text-surface-600"
            />
            <span class="text-sm font-medium">{{ project.company }}</span>
        </div>
        <span v-else-if="role === ROLES.MANAGER && !isDraft" class="text-sm font-semibold text-surface-500 ml-auto">
            <span class="ml-4">Только для чтения</span>
        </span>
    </div>
</template>
