<script setup lang="ts">
import type { ProjectRole } from '@entities/project-role';
import { getProjectRoles } from '@entities/project-role';
import { useUpdateProjectRole } from '@features/project-role/update';
import { type Role, ROLES } from '@shared';
import { ref, computed, watch } from 'vue';

import SkillRequirementsSection from '@widgets/role-details-panel/ui/components/SkillRequirementsSection.vue';

const props = defineProps<{
    visible: boolean;
    roleId: number;
    projectId: number;
    userRole: Role;
    isDraft?: boolean;
    isReadonly?: boolean;
}>();

const emit = defineEmits<{
    (e: 'update:visible', value: boolean): void;
    (e: 'update'): void;
}>();

const { updateRoleDescription } = useUpdateProjectRole();

const role = ref<ProjectRole | null>(null);
const loading = ref(true);

const isManager = computed(() => props.userRole === ROLES.MANAGER);

const roleDescription = ref('');

const skillRequirements = computed(() => {
    if (!role.value) return [];
    return role.value.skills;
});

watch(role, (newRole) => {
    if (newRole) {
        roleDescription.value = newRole.description || 'Описание роли';
    }
});

const handleDescriptionUpdate = async () => {
    if (!role.value) return;
    await updateRoleDescription(props.projectId, props.roleId, roleDescription.value);
};

const loadRole = async (silent = false) => {
    if (!silent) loading.value = true;
    
    const roles = await getProjectRoles(props.projectId);
    role.value = roles.find(r => r.id === props.roleId) || null;
    
    if (!silent) loading.value = false;
};

const handleRefresh = () => {
    loadRole(true);
    emit('update');
};

const handleClose = () => {
    emit('update:visible', false);
};

watch(() => props.visible, (newVisible) => {
    if (newVisible && props.roleId) {
        loadRole();
    }
});

watch(() => props.roleId, () => {
    if (props.visible) {
        loadRole();
    }
});
</script>

<template>
    <Dialog 
        :visible="visible"
        @update:visible="handleClose"
        modal
        :header="role?.name || 'Детали роли'"
        :style="{ width: '50rem' }"
        :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
    >
        <div v-if="loading" class="flex items-center justify-center py-8">
            <ProgressSpinner />
        </div>

        <div v-else-if="role" class="space-y-6">
            <!-- Описание роли -->
            <section>
                <h3 class="text-lg font-semibold text-surface-900 dark:text-surface-0 mb-3">Описание</h3>
                <div v-if="isManager && isDraft">
                    <Textarea 
                        v-model="roleDescription" 
                        rows="3" 
                        class="w-full" 
                        autoResize
                        @blur="handleDescriptionUpdate"
                    />
                </div>
                <p v-else class="text-surface-600 dark:text-surface-400 m-0">
                    {{ roleDescription }}
                </p>
            </section>
            
            <!-- Требования к навыкам -->
            <SkillRequirementsSection 
                :skills="skillRequirements"
                :isReadonly="(!isManager || !isDraft) || isReadonly"
                :roleId="roleId"
                @refresh="handleRefresh"
            />
        </div>

        <div v-else class="flex items-center justify-center py-8 text-surface-500">
            Роль не найдена
        </div>
    </Dialog>
</template>
