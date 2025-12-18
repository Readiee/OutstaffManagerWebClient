<script setup lang="ts">
// TODO: swap to real API when backend is ready
import {ref} from 'vue';
import {deleteSkillFromEmployee} from '@features/skill/delete/api/mock';

const props = defineProps<{ employeeId: number; skillId: number }>();
const emit = defineEmits<{ (e: 'deleted'): void }>();

const isDeleting = ref(false);

const handleDelete = async () => {
    isDeleting.value = true;
    try {
        await deleteSkillFromEmployee(props.employeeId, props.skillId);
        emit('deleted');
    } finally {
        isDeleting.value = false;
    }
};
</script>

<template>
    <Button icon="pi pi-times" severity="danger" text rounded :loading="isDeleting" @click="handleDelete"/>
</template>
