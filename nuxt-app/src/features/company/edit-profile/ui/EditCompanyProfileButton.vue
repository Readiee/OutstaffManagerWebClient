<script setup lang="ts">
const emit = defineEmits<{
    (e: 'edit'): void;
}>();
</script>

<template>
    <Button 
        label="Редактировать" 
        icon="pi pi-pencil" 
        severity="primary"
        @click="emit('edit')"
    />
</template>
