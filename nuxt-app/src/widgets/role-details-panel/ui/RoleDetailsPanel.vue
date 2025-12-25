<script setup lang="ts">
import type { ProjectRole, Candidate } from '@entities/project-role';
import { getProjectRoles } from '@entities/project-role';
import { getRoleCandidates } from '@entities/candidate';
import { useUpdateProjectRole } from '@features/project-role/update';
import { useSelectCandidateForRole } from '@features/candidate';
import { type Role, ROLES } from '@shared';
import { ref, computed, watch } from 'vue';


import CandidatesSection from './components/CandidatesSection.vue';
import SkillRequirementsSection from './components/SkillRequirementsSection.vue';
import AddCandidateDialog from './components/AddCandidateDialog.vue';

const props = defineProps<{
    roleId: number;
    projectId: number;
    companyId: number;
    userRole: Role;
    isDraft?: boolean;
    isApproval?: boolean;
    isReadonly?: boolean;
}>();

const emit = defineEmits<{
    (e: 'update'): void;
}>();

const { updateRoleDescription } = useUpdateProjectRole();
const { selectCandidate } = useSelectCandidateForRole();

const role = ref<ProjectRole | null>(null);
const candidates = ref<Candidate[]>([]);
const loading = ref(true);
const candidatesLoading = ref(false);

const isManager = computed(() => props.userRole === ROLES.MANAGER);
const isClient = computed(() => props.userRole === ROLES.COMPANY);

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
    
    // TODO: API: get role by id (getRoleById - нет в api сейчас)
    const roles = await getProjectRoles(props.projectId);
    role.value = roles.find(r => r.id === props.roleId) || null;
    
    if (!silent) loading.value = false;
};
    
const loadCandidates = async (silent = false) => {
    if (!silent) candidatesLoading.value = true;
    
    candidates.value = await getRoleCandidates(props.roleId);
    
    if (!silent) candidatesLoading.value = false;
};

const handleAddCandidates = () => {
    showAddCandidateDialog.value = true;
};

const handleSelectCandidate = async (candidateId: number) => {
    const success = await selectCandidate(props.roleId, candidateId);
    if (success) {
        handleRefresh('candidates');
    }
};

const handleRefresh = (target: 'all' | 'role' | 'candidates' = 'all') => {
    if (target === 'all' || target === 'role') loadRole(true);
    if (target === 'all' || target === 'candidates') loadCandidates(true);
    if (target === 'all') emit('update');
};

const showAddCandidateDialog = ref(false);

watch(() => props.roleId, () => {
    loadRole();
    loadCandidates();
}, { immediate: true });
</script>

<template>
    <div v-if="loading" class="flex items-center justify-center mt-12">
        <ProgressSpinner />
    </div>

    <div v-else-if="role" class="p-6 h-full overflow-y-auto">
        <!-- Header with role title and action buttons -->
        <div class="flex items-center justify-between mb-6">
            <h2 class="text-2xl font-bold text-surface-900 dark:text-surface-0">
                {{ role.name }}
            </h2>
            <Button 
                v-if="isManager && false"
                label="Кандидаты на роль" 
                icon="pi pi-users" 
                severity="warning"
                @click="handleAddCandidates"
            />
        </div>
        
        <!-- Описание роли -->
        <section class="mb-6">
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
            @refresh="handleRefresh('role')"
        />
        
        <Divider class="my-6!" />
        
        <!-- Кандидаты -->
        <CandidatesSection 
            :candidates="candidates"
            :loading="candidatesLoading"
            :isManager="isManager"
            :isClient="isClient"
            :isDraft="isDraft"
            :isApproval="isApproval"
            :isReadonly="isReadonly"
            :roleId="roleId"
            :projectId="projectId"
            :companyId="companyId"
            @refresh="handleRefresh('candidates')"
            @add="handleAddCandidates"
            @select="handleSelectCandidate"
        />
        
        <!-- Диалог добавления кандидата -->
        <AddCandidateDialog 
            v-model:visible="showAddCandidateDialog"
            :roleId="roleId"
            :projectId="projectId"
            :skillRequirements="skillRequirements"
            :existingCandidates="candidates"
            @added="handleRefresh('candidates')"
        />
    </div>

    <div v-else class="flex items-center justify-center mt-12 text-surface-500">
        Выберите роль для просмотра деталей
    </div>
</template>
