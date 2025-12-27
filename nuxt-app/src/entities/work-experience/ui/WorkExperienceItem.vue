<script setup lang="ts">
import type { WorkExperience } from '../model/types';
import { formatIsoDate } from '@/shared';

defineProps<{
    workExperience: WorkExperience;
}>();
</script>

<template>
    <div class="border border-surface-200 dark:border-surface-700 rounded-lg p-4 bg-surface-0 dark:bg-surface-800">
        <div class="flex justify-between items-start mb-2">
            <h4 class="text-lg font-semibold text-surface-900 dark:text-surface-0">
                {{ workExperience.jobTitle }}
            </h4>
            <div class="text-sm text-surface-600 dark:text-surface-400 shrink-0 ml-4">
                {{ formatIsoDate(workExperience.startDate) }} - {{ workExperience.currentJob ? 'Сейчас' : formatIsoDate(workExperience.endDate) }}
            </div>
        </div>
        <div class="text-sm text-surface-600 dark:text-surface-400 mb-3">
            {{ workExperience.company }} | {{ workExperience.location }}
        </div>
        <p v-if="workExperience.description" class="text-sm text-surface-700 dark:text-surface-300 mb-3">
            {{ workExperience.description }}
        </p>
        <div class="flex justify-end">
            <!-- Actions slot for future edit/delete buttons -->
            <slot name="actions" />
        </div>
    </div>
</template>
