<script setup lang="ts">
import type { ProjectRoleSkill } from '@entities/project-role';
import { SkillCard } from '@widgets/skill-card';

defineProps<{
    roleId: number;
    skills: (ProjectRoleSkill & { description?: string })[];
    isReadonly: boolean;
}>();

const emit = defineEmits<{
    (e: 'refresh'): void;
}>();
</script>

<template>
    <section class="mb-6">
        <h3 class="text-lg font-semibold text-surface-900 dark:text-surface-0 mb-3">
            Требования к навыкам
        </h3>
        
        <div class="space-y-3">
            <SkillCard
                v-for="skill in skills" 
                :key="skill.id" 
                :skill="skill"
                :roleId="roleId"
                :showDeleteButton="!isReadonly"
                @deleted="emit('refresh')"
            />
        </div>
        
        <div v-if="skills.length === 0" class="text-center py-4 text-surface-500">
            Требования к навыкам не указаны
        </div>
    </section>
</template>
