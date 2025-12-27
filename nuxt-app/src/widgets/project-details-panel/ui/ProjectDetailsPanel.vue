<script setup lang="ts">
import { toRefs, computed } from 'vue';
import { type Role } from '@shared';
import { useProjectDetails } from '../model/useProjectDetails';

import ProjectHeader from './components/ProjectHeader.vue';
import ProjectEditForm from './components/ProjectEditForm.vue';
import ProjectReadonlyInfo from './components/ProjectReadonlyInfo.vue';
import ProjectRolesManager from './components/ProjectRolesManager.vue';

const props = defineProps<{
    projectId: number | undefined;
    companyId?: number;
    userRole: Role;
    reviewToken?: string;
}>();

const emit = defineEmits<{
    (e: 'update-list'): void; 
}>();

const { projectId, userRole, companyId, reviewToken } = toRefs(props);

const {
    state,
    form,
    status,
    actions
} = useProjectDetails({
    projectId,
    userRole,
    companyId,
    reviewToken,
    emit
});

const handleUpdateFromForm = (data: { [key: string]: any }) => {
    actions.update(data);
};

const resolvedCompanyId = computed(() => {
    if (companyId.value) return companyId.value;
    if (state.project?.companyId) return state.project.companyId;
});
</script>

<template>
    <div v-if="state.loading" class="flex items-center justify-center mt-12">
        <ProgressSpinner />
    </div>

    <div v-else-if="state.project" class="p-6 h-full overflow-y-auto">
        <h2 class="text-xl font-bold text-surface-900 dark:text-surface-0 mb-6">Основная информация</h2>
        
        <ProjectHeader 
            :project="state.project" 
            :role="userRole" 
            :isDraft="status.isDraft" 
        />
        
        <!-- Editable Fields -->
        <ProjectEditForm 
            v-if="!status.isReadonly"
            v-model:title="form.title"
            v-model:description="form.description"
            v-model:startDate="form.startDate"
            v-model:endDate="form.endDate"
            @update="handleUpdateFromForm"
        />

        <!-- Readonly View -->
        <ProjectReadonlyInfo 
            v-else
            :project="state.project"
        />
        
        <Divider class="my-6!"/>
        
        <ProjectRolesManager 
            :roles="state.roles"
            :userRole="userRole"
            :projectId="state.project.id"
            :companyId="resolvedCompanyId"
            :isReadonly="status.isReadonly"
            :isEmployee="status.isEmployee"
            :isDraft="status.isDraft"
            :loading="state.rolesLoading"
            :reviewToken="reviewToken"
            @refresh="actions.refresh"
        />
        
        <div v-if="!status.isReadonly && status.isDraft" class="mt-8">
             <div v-if="!status.canSubmit" class="text-center text-sm text-surface-500 mb-2">
                Назначьте кандидатов на все роли перед отправкой проекта на рассмотрение
            </div>
            <Button 
                label="Отправить на рассмотрение" 
                class="w-full"
                :disabled="!status.canSubmit"
                @click="actions.submit()"
            />
        </div>

        <div v-if="status.isClient && status.isApproval" class="mt-8">
             <div v-if="!status.canApprove" class="text-center text-sm text-surface-500 mb-2">
                Отберите кандидатов на все роли перед утверждением проекта
            </div>
            <Button 
                label="Утвердить проект" 
                class="w-full mb-2"
                :disabled="!status.canApprove"
                @click="actions.submit()"
            />
            <Button 
                label="Отклонить проект" 
                class="w-full"
                severity="danger"
                @click="actions.reject()"
            />
        </div>

        <div v-if="reviewToken && !status.isClient && status.isApproval" class="mt-8">
            <Button 
                label="Утвердить проект" 
                class="w-full mb-2"
                :disabled="!status.canApprove"
                @click="actions.submit()"
            />
            <Button 
                label="Отклонить проект" 
                class="w-full"
                severity="danger"
                @click="actions.reject()"
            />
        </div>
    </div>
    <div v-else class="flex items-center justify-center mt-12 text-surface-500">
        Выберите проект для просмотра деталей
    </div>
</template>
