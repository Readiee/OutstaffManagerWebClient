<script setup lang="ts">
const props = defineProps<{ modelValue: 'edit' | 'preview' }>();
const emit = defineEmits<{ (e: 'update:modelValue', value: 'edit' | 'preview'): void }>();

const setMode = (value: 'edit' | 'preview') => emit('update:modelValue', value);
</script>

<template>
    <div class="inline-flex gap-2">
        <Button
            :outlined="props.modelValue !== 'edit'"
            :severity="props.modelValue === 'edit' ? 'primary' : 'secondary'"
            size="small"
            @click="setMode('edit')"
        >Редактировать
        </Button>
        <Button
            :outlined="props.modelValue !== 'preview'"
            :severity="props.modelValue === 'preview' ? 'primary' : 'secondary'"
            size="small"
            @click="setMode('preview')"
        >Превью
        </Button>
    </div>
</template>
