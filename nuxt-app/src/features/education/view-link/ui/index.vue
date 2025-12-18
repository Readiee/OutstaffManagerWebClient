<script setup lang="ts">
interface Props {
    to?: string;
}

defineProps<Props>();
</script>

<template>
    <a
        v-if="to"
        :href="to"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-1 font-medium"
        style="color: #3b82f6;"
    >
        <i class="pi pi-paperclip" />
        <span class="text-sm">
            <slot>Ссылка</slot>
        </span>
    </a>
</template>
