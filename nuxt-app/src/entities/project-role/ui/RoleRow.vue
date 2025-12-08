<script setup lang="ts">
import type { ProjectRole } from '../model/types';
import { getSkillLevelSeverity } from '@shared';

defineProps<{
    role: ProjectRole;
}>();
</script>

<template>
    <div class="border border-surface-200 dark:border-surface-700 rounded-lg p-4 bg-surface-0 dark:bg-surface-800">
        <div class="flex justify-between items-start gap-4">
            <div class="flex-1 min-w-0">
                <h4 class="text-lg font-semibold text-surface-900 dark:text-surface-0 mb-2">
                    {{ role.title }}
                </h4>
                <div v-if="role.skills.length" class="flex flex-wrap gap-1.5">
                    <TheTag 
                        v-for="(skill, index) in role.skills" 
                        :key="index"
                        :value="skill.name"
                        :severity="getSkillLevelSeverity(skill.level)"
                        size="small"
                    />
                </div>
            </div>
            <div class="flex items-center gap-2 shrink-0">
                <slot name="actions" />
            </div>
        </div>
        <div class="mt-3">
            <slot name="footer" />
        </div>
    </div>
</template>
