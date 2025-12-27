<script setup lang="ts">
defineProps<{
    title: string;
    subtitle?: string;
}>();

defineEmits<{
    (e: 'action'): void;
}>();
</script>

<template>
    <div class="flex justify-between items-center mb-4 h-10">
        <slot name="title">
            <h1 class="text-xl font-bold text-surface-900 dark:text-surface-0">{{ title }}</h1>
        </slot>
        
        <slot name="subtitle">
            <h2 v-if="subtitle" class="text-lg font-semibold text-surface-700 dark:text-surface-300">{{ subtitle }}</h2>
        </slot>
        
        <slot name="actions" class="flex items-center gap-2" />
    </div>
</template>
