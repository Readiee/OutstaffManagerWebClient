<script setup lang="ts">
import type { Education } from '../model/types';
import { formatIsoDate } from '@/shared';

defineProps<{
    education: Education;
}>();
</script>

<template>
    <div class="border border-surface-200 dark:border-surface-700 rounded-lg p-4 bg-surface-0 dark:bg-surface-800">
        <div class="flex justify-between items-start mb-2">
            <h4 class="text-base font-semibold text-surface-900 dark:text-surface-0">
                {{ education.degree }} | {{ education.field }}
            </h4>
            <div class="text-xs text-surface-600 dark:text-surface-400 shrink-0 ml-4">
                {{ formatIsoDate(education.startDate) }} - {{ education.currentEducation ? 'Сейчас' : formatIsoDate(education.endDate) }}
            </div>
        </div>
        <div class="text-sm text-surface-600 dark:text-surface-400 mb-1">
            {{ education.institution }} | {{ education.location }}
        </div>
        <div class="flex justify-between items-center mb-3">
            <div v-if="education.grade" class="text-xs text-surface-600 dark:text-surface-400">
                Средняя оценка: {{ education.grade }}
            </div>
            <!-- Link button slot for future feature -->
            <slot name="link" />
        </div>
        <p v-if="education.description" class="text-xs text-surface-700 dark:text-surface-300 mb-3">
            {{ education.description }}
        </p>
        <div class="flex justify-end">
            <!-- Actions slot for future edit/delete buttons -->
            <slot name="actions" />
        </div>
    </div>
</template>
