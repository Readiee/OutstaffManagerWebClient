<script setup lang="ts">
import type { Skill } from '../model/types';
import { getSkillLevelSeverity } from '@shared';

defineProps<{
    skill: Skill;
}>();
</script>

<template>
    <div class="border border-surface-200 dark:border-surface-700 rounded-lg px-4 py-3 bg-surface-0 dark:bg-surface-800">
        <div class="flex justify-between items-start gap-4">
            <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2">
                    <h5 class="text-sm font-semibold text-surface-900 dark:text-surface-0">
                        {{ skill.name }}
                    </h5>
                    <TheTag 
                        :value="skill.level"
                        :severity="getSkillLevelSeverity(skill.level)"
                        size="small"
                        class="capitalize"
                    />
                </div>
                <p v-if="skill.description" class="text-sm text-surface-600 dark:text-surface-400">
                    {{ skill.description }}
                </p>
            </div>
            <div class="flex items-center gap-2 shrink-0">
                <!-- Actions slot for future delete button -->
                <slot name="actions" />
            </div>
        </div>
    </div>
</template>
