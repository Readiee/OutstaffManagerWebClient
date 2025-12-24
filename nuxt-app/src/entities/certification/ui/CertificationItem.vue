<script setup lang="ts">
import type { Certification } from '../model/types';

defineProps<{
    certification: Certification;
}>();
</script>

<template>
    <div class="border border-surface-200 dark:border-surface-700 rounded-lg p-4 bg-surface-0 dark:bg-surface-800">
        <div class="flex justify-between items-start">
            <div class="flex-1">
                <h4 class="text-base font-semibold text-surface-900 dark:text-surface-0 mb-1">
                    {{ certification.name }}
                </h4>
                <div class="text-sm text-surface-600 dark:text-surface-400">
                    {{ certification.issuer }} - {{ certification.date }}
                </div>
            </div>
            <div class="shrink-0 ml-4">
                <!-- Link button slot for tiny link icon -->
                <slot name="link" />
            </div>
        </div>
    </div>
</template>
