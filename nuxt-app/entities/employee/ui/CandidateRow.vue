<script setup lang="ts">
import type { Employee, Skill, SkillLevel } from '../model/types';
import { computed } from 'vue';

type SelectionStatus = 'selected' | 'rejected' | 'none';
type ResumeStatus = 'original' | 'modified';

const props = withDefaults(defineProps<{
    candidate: Employee;
    status?: SelectionStatus;
    resumeStatus?: ResumeStatus;
    maxSkills?: number;
}>(), {
    status: 'none',
    resumeStatus: 'original',
    maxSkills: 10
});

const skillLevelToSeverity = (level: SkillLevel): 'success' | 'warn' | 'danger' => {
    switch (level) {
        case 'senior':
            return 'danger';
        case 'middle':
            return 'warn';
        case 'junior':
            return 'success';
    }
};

const displayedSkills = computed(() => {
    if (!props.candidate.skills) return [];
    
    const levelPriority: Record<SkillLevel, number> = {
        'senior': 3,
        'middle': 2,
        'junior': 1
    };
    
    return [...props.candidate.skills]
        .sort((a, b) => levelPriority[b.level] - levelPriority[a.level])
        .slice(0, props.maxSkills);
});

const selectionStatusConfig = computed(() => {
    if (props.status === 'none') return null;
    
    return {
        text: props.status === 'selected' ? 'Отобран' : 'Не отобран',
        severity: props.status === 'selected' ? 'success' : 'secondary'
    } as const;
});

const resumeStatusText = computed(() => {
    const isModified = props.resumeStatus === 'modified';
    return isModified ? 'Резюме скорректировано' : 'Оригинальное резюме';
});

const showResumeWarning = computed(() => {
    return props.resumeStatus === 'modified';
});
</script>

<template>
    <GeneralRow class="border-b border-surface-200 dark:border-surface-800">
        <template #start>
            <div class="flex items-center gap-3 flex-1 min-w-0">
            <TheAvatarWithText
                    avatarSize="small"
                    :image="candidate.avatar"
                    :name="candidate.name"
                >
                    <template #content>
                        <div v-if="candidate.skills?.length" class="flex items-center gap-1 flex-wrap my-1">
                            <TheTag
                                v-for="skill in displayedSkills"
                                :key="skill.name"
                                :value="skill.name"
                                :severity="skillLevelToSeverity(skill.level)"
                                size="small"
                            />
                        </div>
                    </template>
                    <template #description>
                        <!-- Статус резюме -->
                        <div v-if="resumeStatusText" class="flex items-center gap-2 text-sm text-surface-500">
                            <i v-if="showResumeWarning" class="pi pi-exclamation-triangle text-warn-500"></i>
                            <i v-else class="pi pi-check text-success-500"></i>
                            <span>{{ resumeStatusText }}</span>
                        </div>
                    </template>
                </TheAvatarWithText>
            </div>
        </template>
        
        <template #end>
            <div class="flex items-center gap-3">
                <!-- Слот для кнопок действий -->
                <div class="flex items-center gap-2">
                    <slot name="actions">
                        <Button icon="pi pi-chevron-right" iconPos="right" label="Резюме" severity="secondary" size="small" /> 
                    </slot>
                </div>
            </div>
        </template>
    </GeneralRow>
</template>
