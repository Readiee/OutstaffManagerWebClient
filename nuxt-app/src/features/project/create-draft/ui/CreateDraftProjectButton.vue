<script setup lang="ts">
const emit = defineEmits<{
    (e: 'create'): void;
}>();
</script>

<template>
    <Button 
        label="Добавить" 
        icon="pi pi-plus" 
        severity="primary"
        @click="emit('create')"
    />
</template>
