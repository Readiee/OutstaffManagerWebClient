<script setup lang="ts">
import { useDeleteProjectRole } from '../model/useDeleteProjectRole';

const props = defineProps<{
    projectId: number;
    roleId: number;
}>();

const emit = defineEmits<{
    (e: 'deleted'): void;
}>();

const { deleteRole, isDeleting } = useDeleteProjectRole();

const handleDelete = async () => {
    // TODO: Add confirmation dialog
    const success = await deleteRole(props.projectId, props.roleId);
    if (success) {
        emit('deleted');
    }
};
</script>

<template>
    <Button 
        icon="pi pi-times" 
        severity="danger" 
        text
        rounded
        :loading="isDeleting"
        @click="handleDelete"
    />
</template>
