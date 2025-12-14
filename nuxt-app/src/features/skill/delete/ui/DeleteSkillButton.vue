<script setup lang="ts">
import { useDeleteSkill } from '../model/useDeleteSkill';

const props = defineProps<{
    roleId: number;
    skillId: number;
}>();

const emit = defineEmits<{
    (e: 'deleted'): void;
}>();

const { deleteSkillFromRole, isDeleting } = useDeleteSkill();

const handleDelete = async () => {
    // TODO: Add confirmation dialog
    const success = await deleteSkillFromRole(props.roleId, props.skillId);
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
