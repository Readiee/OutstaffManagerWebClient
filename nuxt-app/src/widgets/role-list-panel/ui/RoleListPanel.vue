<script setup lang="ts">
import type { ProjectRole } from '@entities/project-role';
import { RoleRow } from '@entities/project-role';
import { AddProjectRoleButton } from '@features/project-role/add';
import { DeleteProjectRoleButton } from '@features/project-role/delete';
import { type Role, ROLES, pluralizeCandidates, useRoleAutocomplete } from '@shared';

const props = defineProps<{
    roles: ProjectRole[];
    selectedRoleId?: number | null;
    userRole: Role;
    projectId: number;
    showCreateButton?: boolean;
    isDraft?: boolean;
}>();

const emit = defineEmits<{
    (e: 'select', roleId: number): void;
    (e: 'update'): void;
    (e: 'delete', roleId: number): void;
}>();

const searchQuery = ref('');
const { selectedRole: selectedRoleToAdd, roleSuggestions, searchRole, resetSelection } = useRoleAutocomplete();

const filteredRoles = computed(() => {
    if (!searchQuery.value) return props.roles;
    const query = searchQuery.value.toLowerCase();
    return props.roles.filter(role => 
        role.name.toLowerCase().includes(query)
    );
});

const isManager = computed(() => props.userRole === ROLES.MANAGER);

const handleRoleClick = (role: ProjectRole) => {
    emit('select', role.id);
};

const handleRoleAdded = () => {
    resetSelection();
    emit('update');
};

const handleRoleDeleted = (roleId: number) => {
    emit('delete', roleId);
    emit('update');
};

// TODO: wrap to composable? ()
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
    <div class="flex flex-col h-full overflow-hidden">
        <!-- Fixed Header Section -->
        <div class="p-4 border-b border-surface-200 dark:border-surface-700 shrink-0 bg-surface-50 dark:bg-surface-900">
            <h2 class="text-xl font-bold text-surface-900 dark:text-surface-0 mb-4">Роли проекта</h2>
            <!-- TODO: wrap to component (reuse in ProjectRolesManager and RoleListPanel) -->
            <div v-if="isManager && showCreateButton && isDraft" class="flex gap-2 mb-3">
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
        </div>
        
        <!-- Scrollable Role List -->
        <div class="flex-1 overflow-y-auto p-4 space-y-3 min-h-0">
            <div 
                v-for="role in filteredRoles" 
                :key="role.id"
                class="cursor-pointer relative group"
                :class="{ 'ring-2 ring-primary rounded-lg': role.id === selectedRoleId }"
                @click="handleRoleClick(role)"
            >
                <RoleRow :role="role">
                    <template #actions>
                        <DeleteProjectRoleButton 
                            v-if="isManager && isDraft"
                            :projectId="projectId" 
                            :roleId="role.id" 
                            @deleted="handleRoleDeleted(role.id)" 
                        />
                    </template>
                    <template #footer>
                        <div v-if="role.candidatesCount === 0 || !role.candidatesCount" class="flex items-center gap-2 text-yellow-600">
                            <i class="pi pi-exclamation-triangle text-sm" />
                            <span class="text-sm">Кандидаты не назначены</span>
                        </div>
                        <div v-else class="text-sm text-surface-600 dark:text-surface-400">
                            {{ pluralizeCandidates(role.candidatesCount) }}
                        </div>
                    </template>
                </RoleRow>
            </div>
            
            <div v-if="filteredRoles.length === 0" class="text-center py-8 text-surface-500">
                Роли не найдены
            </div>
        </div>
    </div>
</template>
