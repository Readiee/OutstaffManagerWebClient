<script setup lang="ts">
import { computed } from 'vue';
import type { ProjectRole } from '@entities/project-role';
import { ProjectRoleCard } from '@widgets/project-role-card';
import { AddProjectRoleButton } from '@features/project-role/add';
import  { type Role, useRoleAutocomplete } from '@shared';

const props = defineProps<{
    roles: ProjectRole[];
    userRole: Role;
    projectId: number;
    companyId?: number;
    isReadonly: boolean;
    isEmployee: boolean;
    isDraft?: boolean;
    loading?: boolean;
    reviewToken?: string;
}>();

const emit = defineEmits<{
    (e: 'refresh'): void;
}>();

const { selectedRole: selectedRoleToAdd, roleSuggestions, searchRole, resetSelection } = useRoleAutocomplete();

const handleRoleAdded = () => {
    resetSelection();
    emit('refresh');
}

const selectedRoleValue = computed(() => {
    if (!selectedRoleToAdd.value) return null;
    if (typeof selectedRoleToAdd.value === 'object') {
        const role = selectedRoleToAdd.value as any;
        return role.value || role.label || null;
    }
    return selectedRoleToAdd.value;
});
</script>

<template>
    <div class="mb-6 relative">
        <h2 class="text-xl font-bold text-surface-900 dark:text-surface-0 mb-6">
                {{ isEmployee ? 'Ваши роли' : 'Роли' }}
        </h2>
        
        <div v-if="!isReadonly && isDraft" class="flex gap-2 mb-4 items-center">
            <AutoComplete 
                v-model="selectedRoleToAdd" 
                :suggestions="roleSuggestions" 
                @complete="searchRole"
                optionLabel="label"
                optionValue="value"
                dropdown
                placeholder="Выберите роль"
                class="flex-1"
            />
            <AddProjectRoleButton
                :projectId="projectId"
                :roleTitle="selectedRoleValue"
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
                :reviewToken="reviewToken"
                @refresh="emit('refresh')"
            />
        </div>
        
        <div v-if="!loading && roles.length === 0" class="text-center py-4 text-surface-500">
            Роли не добавлены
        </div>
    </div>
</template>
