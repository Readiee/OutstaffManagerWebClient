<script setup lang="ts">
import { ref, computed } from 'vue';
import type { ProjectRole } from '@entities/project-role';
import RoleRow from '@entities/project-role/ui/RoleRow.vue';
import { DeleteProjectRoleButton } from '@features/project-role/delete';
import { type Role, ROLES, SELECTION_STATUSES } from '@shared';
import { pluralizeCandidates } from '@shared';
import RoleDetailsModal from './RoleDetailsModal.vue';

const props = defineProps<{
    role: ProjectRole;
    userRole: Role;
    projectId?: number;
    companyId?: number;
    isDraft?: boolean;
    reviewToken?: string;
}>();

const emit = defineEmits<{
    (e: 'refresh'): void;
    (e: 'viewResume', roleId: number): void;
}>();

const router = useRouter();

const isManager = computed(() => props.userRole === ROLES.MANAGER);
const isEmployee = computed(() => props.userRole === ROLES.EMPLOYEE);
const isClient = computed(() => props.userRole === ROLES.COMPANY);

const showRoleDetails = ref(false);

const handleConfigure = () => {
    // For employees, show modal instead of routing
    if (isEmployee.value) {
        showRoleDetails.value = true;
        return;
    }

    if (!props.projectId) {
        console.warn('Missing projectId for routing.');
        return;
    }

    if (props.reviewToken) {
        router.push(`/review/${props.reviewToken}/roles?role=${props.role.id}`);
        return;
    }

    let path = `/projects/${props.projectId}/roles?role=${props.role.id}`;
    if (props.companyId && isManager.value) {
        path = `/companies/${props.companyId}` + path;
    }

    router.push(path);
};

const handleViewResume = (roleId: number) => {
    const path = `/projects/${props.projectId}/roles/${roleId}/candidates/${props.role.selectedCandidate.id}/resume`;
    router.push(path);
};
const avatarUrl = computed(() => {
  if (!props.role.selectedCandidate?.avatar.startsWith('http')) return 'https://i.sstatic.net/SE2cv.jpg';
  return props.role.selectedCandidate?.avatar;
});
</script>

<template>
    <RoleRow :role="role">
        <template #actions>
            <!-- Manager actions -->
            <template v-if="isManager">
                <Button 
                    :label="isDraft ? 'Настроить' : 'Подробнее'" 
                    :icon="isDraft ? 'pi pi-cog' : 'pi pi-chevron-right'" 
                    :iconPos="isDraft ? 'left' : 'right'"
                    severity="secondary"
                    outlined
                    size="small"
                    @click="handleConfigure"
                />
                <DeleteProjectRoleButton 
                    v-if="projectId && isDraft"
                    :projectId="projectId" 
                    :roleId="role.id" 
                    @deleted="emit('refresh')" 
                />
            </template>
            
            <!-- Employee actions -->
            <template v-if="isEmployee">
                <Tag 
                    :value="role.selectionStatus" 
                    :severity="role.selectionStatus === SELECTION_STATUSES.SELECTED ? 'success' : 'secondary'"
                />
                <Button 
                    label="Подробнее" 
                    icon="pi pi-chevron-right" 
                    iconPos="right"
                    severity="secondary"
                    outlined
                    size="small"
                    @click="handleConfigure"
                />
            </template>
            
            <!-- Client actions -->
            <template v-if="isClient">
                <Button 
                    label="Подробнее" 
                    icon="pi pi-chevron-right" 
                    iconPos="right"
                    severity="secondary"
                    outlined
                    size="small"
                    @click="handleConfigure"
                />
            </template>
        </template>
        
        <template #footer>
            <!-- Manager footer -->
            <template v-if="isManager">
                <div v-if="role.candidatesCount === 0 || !role.candidatesCount" class="flex items-center gap-2 text-yellow-600">
                    <i class="pi pi-exclamation-triangle text-sm" />
                    <span class="text-sm">Кандидаты не назначены</span>
                </div>
                <div v-else class="text-sm text-surface-600 dark:text-surface-400">
                    {{ pluralizeCandidates(role.candidatesCount) }}
                </div>
            </template>
            
            <!-- Employee footer -->
            <template v-if="isEmployee">
                <div class="flex flex-row-reverse items-center justify-between">
                    <Button 
                        label="Резюме" 
                        link 
                        size="small"
                        icon="pi pi-chevron-right"
                        iconPos="right"
                        @click="handleViewResume(role.id)"
                    />
                    <div v-if="role.resumeStatus" class="flex items-center gap-2">
                        <i v-if="role.resumeStatus === 'Оригинальное резюме'" class="pi pi-check-circle text-green-600 text-sm" />
                        <i v-else class="pi pi-exclamation-triangle text-orange-600 text-sm" />
                        <span class="text-sm text-surface-600 dark:text-surface-400">
                            {{ role.resumeStatus }}
                        </span>
                    </div>
                </div>
            </template>
            
            <!-- Client footer -->
            <template v-if="isClient && role.selectedCandidate">
                <div class="flex items-center gap-3">
                    <Chip class="text-sm" :label="role.selectedCandidate.name" :image="avatarUrl" />
                    <Button 
                        label="Резюме" 
                        link 
                        size="small"
                        icon="pi pi-chevron-right"
                        iconPos="right"
                        @click="handleViewResume(role.id)"
                    />
                </div>
            </template>
        </template>
    </RoleRow>

    <!-- Modal for role details (for employees) -->
    <RoleDetailsModal 
        v-model:visible="showRoleDetails"
        :roleId="role.id"
        :projectId="projectId || 0"
        :userRole="userRole"
        :isDraft="isDraft"
        @update="emit('refresh')"
    />
</template>
