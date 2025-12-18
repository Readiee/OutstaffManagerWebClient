<script setup lang="ts">
import type { WorkExperience } from "@entities/work-experience";
import TheInputField from "@shared/ui/TheInputField.vue";

interface Props {
    workExperience: WorkExperience;
}

const props = defineProps<Props>();
</script>

<template>
    <div class="border border-surface-200 dark:border-surface-700 rounded-lg p-4 bg-surface-0 dark:bg-surface-800">
        <div class="flex justify-between items-start mb-2">
            <TheInputField 
                class="text-base font-semibold text-surface-900 dark:text-surface-0 grow shrink" 
                :defaultValue="workExperience.jobTitle" 
            />
            <TheInputField 
                class="text-xs text-surface-600 dark:text-surface-400 shrink-0 ml-4 w-24" 
                :defaultValue="workExperience.startDate + ' - ' + (workExperience.currentJob ? 'Сейчас' : workExperience.endDate)"
            />
        </div>
        <div class="text-sm text-surface-600 dark:text-surface-400 mb-1">
            <TheInputField 
                class="text-sm w-full" 
                :defaultValue="workExperience.company + ' | ' + workExperience.location" 
            />
        </div>
        <Textarea 
            v-if="workExperience.description"
            :value="workExperience.description"
            class="text-xs text-surface-700 dark:text-surface-300 w-full mb-3"
            rows="3"
            placeholder="Описание опыта работы..."
        />
        <div class="flex justify-end">
            <!-- Actions slot -->
            <slot name="actions" />
        </div>
    </div>
</template>

