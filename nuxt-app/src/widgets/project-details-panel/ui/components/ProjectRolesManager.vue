<script setup lang="ts">
import type { ProjectRole } from '@entities/project-role';
import { ProjectRoleCard } from '@widgets/project-role-card';
import { AddProjectRoleButton } from '@features/project-role/add';
import type { Role } from '@shared';

const props = defineProps<{
    roles: ProjectRole[];
    userRole: Role;
    projectId: number;
    companyId?: number;
    isReadonly: boolean;
    isEmployee: boolean;
    isDraft?: boolean;
    loading?: boolean;
}>();

const emit = defineEmits<{
    (e: 'refresh'): void;
}>();

const selectedRoleToAdd = ref<string | null>(null);

// TODO: move to constants (shared/api?)
const availableRoles = [
    { label: 'Backend-разработчик', value: 'Backend-разработчик' },
    { label: 'Frontend-разработчик', value: 'Frontend-разработчик' },
    { label: 'UI/UX-дизайнер', value: 'UI/UX-дизайнер' },
    { label: 'DevOps-инженер', value: 'DevOps-инженер' },
    { label: 'QA-инженер', value: 'QA-инженер' },
    { label: 'Project Manager', value: 'Project Manager' },
];

const handleRoleAdded = () => {
    selectedRoleToAdd.value = null;
    emit('refresh');
}
</script>

<template>
    <div class="mb-6 relative">
        <h2 class="text-xl font-bold text-surface-900 dark:text-surface-0 mb-6">
                {{ isEmployee ? 'Ваши роли' : 'Роли' }}
        </h2>
        
        <div v-if="!isReadonly && isDraft" class="flex gap-2 mb-4 items-center">
            <Select 
                v-model="selectedRoleToAdd" 
                :options="availableRoles" 
                optionLabel="label"
                optionValue="value"
                placeholder="Выберите роль"
                class="flex-1"
            />
            <AddProjectRoleButton
                :projectId="projectId"
                :roleTitle="selectedRoleToAdd"
                @added="handleRoleAdded"
            />
        </div>
        
        <div v-if="loading" class="flex justify-center py-4">
            <ProgressSpinner style="width: 50px; height: 50px" />
        </div>
        <div v-else class="space-y-3">
            <ProjectRoleCard 
                v-for="role in roles" 
                :key="role.id"
                :role="role"
                :userRole="userRole"
                :projectId="projectId"
                :companyId="companyId"
                :isDraft="isDraft"
                @refresh="emit('refresh')"
            />
        </div>
        
        <div v-if="!loading && roles.length === 0" class="text-center py-4 text-surface-500">
            Роли не добавлены
        </div>
    </div>
</template>
