<script setup lang="ts">
import type { Project } from '../model/types';
import { type Role, getProjectStatusSeverity } from '@shared';
import { computed } from 'vue';
import ProjectRoleInfo from './ProjectRoleInfo.vue';
import { ROLES } from '@shared';

const props = defineProps<{
    project: Project;
    variant?: 'default' | 'compact';
    role?: Role;
    showDelete?: boolean;
}>();

const emit = defineEmits<{
    (e: 'delete', projectId: number): void;
}>();

const statusSeverity = computed(() => {
    return getProjectStatusSeverity(props.project.status);
});

const handleDelete = (event: Event) => {
    event.stopPropagation();
    emit('delete', props.project.id);
};
</script>

<template>
    <Card class="cursor-pointer h-full">
        <template #title>
            <div class="flex justify-between items-start gap-2">
                <div class="flex flex-col w-full">
                    <span 
                        class="text-lg font-semibold leading-6 mb-2"
                        :class="variant === 'compact' ? 'line-clamp-1' : 'line-clamp-2'"
                    >
                        {{ project.title }}
                    </span>
                    <div 
                        v-if="project.company && role !== ROLES.COMPANY && !(variant === 'compact' && role === ROLES.MANAGER)" 
                        class="text-sm font-medium"
                    >
                        {{ project.company }}
                    </div>
                </div>
                <Avatar 
                    v-if="project.company && role !== ROLES.COMPANY && !(variant === 'compact' && role === ROLES.MANAGER)" 
                    :label="project.company.substring(0, 2).toUpperCase()" 
                    shape="circle" 
                    class="bg-surface-200 text-surface-600 dark:bg-surface-700 dark:text-surface-200 shrink-0" 
                />
                <Button
                    v-else-if="showDelete"
                    icon="pi pi-trash"
                    severity="danger"
                    text
                    rounded
                    size="small"
                    @click="handleDelete"
                />
            </div>
        </template>

        <template #subtitle>
            <p 
                class="text-sm mb-2"
                :class="variant === 'compact' ? 'line-clamp-2' : 'line-clamp-3'"
            >
                {{ project.description }}
            </p>
        </template>

        <template #footer>
            <div class="flex justify-between items-center">
                <ProjectRoleInfo :project="project" :role="role" />
                <div class="flex items-center gap-2">
                    <TheTag :value="project.status" :severity="statusSeverity" rounded></TheTag>
                </div>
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
