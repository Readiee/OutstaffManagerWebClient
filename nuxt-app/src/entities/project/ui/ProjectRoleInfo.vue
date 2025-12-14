<script setup lang="ts">
import type { Project } from '../model/types';
import { type Role, ROLES, pluralizeRoles, formatIsoDate } from '@shared';

defineProps<{
    project: Project;
    role?: Role;
}>();
</script>

<template>
    <div v-if="role === ROLES.MANAGER" class="flex flex-col gap-1">
        <span v-if="project.rolesCount" class="text-xs font-medium">{{ pluralizeRoles(project.rolesCount) }}</span>
        <span v-if="project.createdAt" class="text-xs text-surface-400">Создано: {{ formatIsoDate(project.createdAt) }}</span>
    </div>
    
    <div v-else-if="role === ROLES.EMPLOYEE" class="flex flex-col gap-1">
        <span v-if="project.role" class="text-sm font-semibold">{{ project.role }}</span>
    </div>
    
    <div v-else-if="role === ROLES.COMPANY" class="flex flex-col gap-1">
        <span v-if="project.rolesCount" class="text-xs font-medium">{{ pluralizeRoles(project.rolesCount) }}</span>
    </div>
</template>
