<script setup lang="ts">
import type { ProjectRoleSkill } from '@entities/project-role';
import { getSkillLevelSeverity } from '@shared';

defineProps<{
    skills: (ProjectRoleSkill & { description?: string })[];
    isReadonly: boolean;
}>();

const emit = defineEmits<{
    (e: 'remove', skillIndex: number): void;
}>();
</script>

<template>
    <section class="mb-6">
        <h3 class="text-lg font-semibold text-surface-900 dark:text-surface-0 mb-3">
            Требования к навыкам
        </h3>
        
        <div class="space-y-3">
            <Card v-for="(skill, index) in skills" :key="index" class="relative">
                <template #content>
                    <div class="flex items-start justify-between gap-4">
                        <div class="flex-1">
                            <div class="flex items-center gap-2 mb-2">
                                <span class="font-medium text-surface-900 dark:text-surface-0">
                                    {{ skill.name }}
                                </span>
                                <TheTag 
                                    :value="skill.level" 
                                    :severity="getSkillLevelSeverity(skill.level)" 
                                    size="small"
                                />
                            </div>
                            <p v-if="skill.description" class="text-sm text-surface-500 m-0">
                                {{ skill.description }}
                            </p>
                        </div>
                        <Button 
                            v-if="!isReadonly"
                            icon="pi pi-times" 
                            severity="danger" 
                            text
                            rounded
                            @click="emit('remove', index)"
                        />
                    </div>
                </template>
            </Card>
        </div>
        
        <div v-if="skills.length === 0" class="text-center py-4 text-surface-500">
            Требования к навыкам не указаны
        </div>
    </section>
</template>
