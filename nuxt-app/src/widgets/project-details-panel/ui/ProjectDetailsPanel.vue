<script setup lang="ts">
import { toRefs } from 'vue';
import { type Role } from '@shared';
import { useProjectDetails } from '../model/useProjectDetails';

// Sub-components
import ProjectHeader from './components/ProjectHeader.vue';
import ProjectEditForm from './components/ProjectEditForm.vue';
import ProjectReadonlyInfo from './components/ProjectReadonlyInfo.vue';
import ProjectRolesManager from './components/ProjectRolesManager.vue';

const props = defineProps<{
    projectId: number | undefined;
    companyId?: number;
    userRole: Role;
}>();

const emit = defineEmits<{
    (e: 'submit'): void;
    (e: 'update-list'): void; 
}>();

const { projectId, userRole, companyId } = toRefs(props);

const {
    project,
    roles,
    loading,
    rolesLoading,
    isAddingRole,
    
    editableTitle,
    editableDescription,
    editableStartDate,
    editableEndDate,

    isReadonly,
    isDraft,
    canSubmit,
    isEmployee,

    handleUpdate,
    handleAddRole,
    handleRefresh
} = useProjectDetails({
    projectId,
    userRole,
    companyId,
    emit
});

const handleUpdateFromForm = (data: { [key: string]: any }) => {
    handleUpdate(data);
};
</script>

<template>
    <div v-if="loading" class="flex items-center justify-center mt-12">
        <ProgressSpinner />
    </div>

    <div v-else-if="project" class="p-6 h-full overflow-y-auto">
        <h2 class="text-xl font-bold text-surface-900 dark:text-surface-0 mb-6">Основная информация</h2>
        
        <ProjectHeader 
            :project="project" 
            :role="userRole" 
            :isDraft="isDraft" 
        />
        
        <!-- Editable Fields -->
        <ProjectEditForm 
            v-if="!isReadonly"
            v-model:title="editableTitle"
            v-model:description="editableDescription"
            v-model:startDate="editableStartDate"
            v-model:endDate="editableEndDate"
            @update="handleUpdateFromForm"
        />

        <!-- Readonly View -->
        <ProjectReadonlyInfo 
            v-else
            :project="project"
        />
        
        <Divider class="my-6!"/>
        
        <ProjectRolesManager 
            :roles="roles"
            :userRole="userRole"
            :projectId="project.id"
            :companyId="companyId || project.companyId"
            :isReadonly="isReadonly"
            :isAdding="isAddingRole"
            :isEmployee="isEmployee"
            :loading="rolesLoading"
            @add-role="handleAddRole"
            @refresh="handleRefresh"
        />
        
        <div v-if="!isReadonly && isDraft" class="mt-8">
             <div v-if="!canSubmit" class="text-center text-sm text-surface-500 mb-2">
                Назначьте кандидатов на все роли перед отправкой проекта на рассмотрение.
            </div>
            <Button 
                label="Отправить на рассмотрение" 
                class="w-full"
                severity="warning"
                :disabled="!canSubmit"
                @click="emit('submit')"
            />
        </div>
    </div>

    <div v-else class="flex items-center justify-center mt-12 text-surface-500">
        Выберите проект для просмотра деталей
    </div>
</template>
