<script setup lang="ts">
import { useAddProjectRole } from '../model/useAddProjectRole';

const props = defineProps<{
    projectId: number;
    roleTitle: string | null;
}>();

const emit = defineEmits<{
    (e: 'added'): void;
}>();

const { addRole, isAdding } = useAddProjectRole();

const handleAddRole = async () => {
    if (props.roleTitle) {
        const newRole = await addRole(props.projectId, props.roleTitle);
        if (newRole) {
            emit('added');
        }
    }
}
</script>

<template>
    <Button
        icon="pi pi-plus"
        label="Добавить роль"
        severity="primary"
        :disabled="!props.roleTitle"
        :loading="isAdding"
        @click="handleAddRole"
    />
</template>
