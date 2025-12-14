<script setup lang="ts">
import type { ProjectRole, ProjectRoleSkill } from '@entities/project-role';
import type { Employee, SelectionStatus, ResumeStatus } from '@entities/employee/model/types';
import { getProjectRoles } from '@entities/project-role';
import { getEmployees } from '@entities/employee';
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
}>();

const emit = defineEmits<{
    (e: 'update'): void;
}>();

const role = ref<ProjectRole | null>(null);
const candidates = ref<(Employee & { status: SelectionStatus; resumeStatus: ResumeStatus })[]>([]);
const loading = ref(true);
const candidatesLoading = ref(false);

const isManager = computed(() => props.userRole === ROLES.MANAGER);

// Mock описание роли (в реальности будет приходить с бэкенда)
const roleDescription = computed(() => {
    return 'Короткое описание задач для роли. Lorem ipsum dolor sit amet consectetur adipisicing elit.';
});

// Mock требования к навыкам (расширенные данные, в реальности с бэкенда)
const skillRequirements = computed(() => {
    if (!role.value) return [];
    return role.value.skills.map(skill => ({
        ...skill,
        description: `Какое-то дополнительное описание к скиллу (max_length = N)`
    }));
});

const loadRole = async () => {
    loading.value = true;
    
    const roles = await getProjectRoles(props.projectId);
    role.value = roles.find(r => r.id === props.roleId) || null;
    
    loading.value = false;
};

const loadCandidates = async () => {
    candidatesLoading.value = true;
    
    const employees = await getEmployees();
    
    // Mock: назначаем случайные статусы кандидатам
    candidates.value = employees.slice(0, 4).map((emp, index) => ({
        ...emp,
        status: index === 0 ? 'selected' : (index === 1 ? 'rejected' : 'none') as SelectionStatus,
        resumeStatus: index % 2 === 0 ? 'modified' : 'original' as ResumeStatus
    }));
    
    candidatesLoading.value = false;
};

const handleAddCandidates = () => {
    showAddCandidateDialog.value = true;
};

const handleRefresh = () => {
    loadRole();
    loadCandidates();
    emit('update');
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
                {{ role.title }}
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
            <Card class="shadow-none!">
                <template #content>
                    <p class="text-surface-600 dark:text-surface-400 m-0">
                        {{ roleDescription }}
                    </p>
                </template>
            </Card>
        </section>
        
        <!-- Требования к навыкам, TODO: draftMode (project.status === 'draft')-->
        <SkillRequirementsSection 
            :skills="skillRequirements"
            :isReadonly="!isManager || !isDraft"
            :roleId="roleId"
            @refresh="handleRefresh"
        />
        
        <Divider class="my-6!" />
        
        <!-- Кандидаты -->
        <CandidatesSection 
            :candidates="candidates"
            :loading="candidatesLoading"
            :isManager="isManager"
            :roleId="roleId"
            :projectId="projectId"
            @refresh="handleRefresh"
            @add="handleAddCandidates"
        />
        
        <!-- Диалог добавления кандидата -->
        <AddCandidateDialog 
            v-model:visible="showAddCandidateDialog"
            :roleId="roleId"
            :projectId="projectId"
            @added="handleRefresh"
        />
    </div>

    <div v-else class="flex items-center justify-center mt-12 text-surface-500">
        Выберите роль для просмотра деталей
    </div>
</template>
