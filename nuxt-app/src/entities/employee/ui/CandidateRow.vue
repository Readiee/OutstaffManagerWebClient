<script setup lang="ts">
import type { Employee, SelectionStatus, ResumeStatus } from '../model/types';
import { getSkillLevelSeverity, getSkillLevelPriority } from '@shared';
import { computed } from 'vue';
import { RESUME_STATUSES } from '@shared';

const props = withDefaults(defineProps<{
    candidate: Employee;
    status?: SelectionStatus;
    resumeStatus?: ResumeStatus;
    maxSkills?: number;
}>(), {
    status: RESUME_STATUSES.NONE,
    resumeStatus: RESUME_STATUSES.ORIGINAL,
    maxSkills: 10
});

const displayedSkills = computed(() => {
    if (!props.candidate.skills) return [];
    
    return [...props.candidate.skills]
        .sort((a, b) => getSkillLevelPriority(b.level) - getSkillLevelPriority(a.level))
        .slice(0, props.maxSkills);
});

const selectionStatusConfig = computed(() => {
    if (props.status === RESUME_STATUSES.NONE) return null;
    
    return {
        text: props.status === RESUME_STATUSES.SELECTED ? 'Отобран' : 'Не отобран',
        severity: props.status === RESUME_STATUSES.SELECTED ? 'success' : 'secondary'
    } as const;
});

const resumeStatusText = computed(() => {
    const isModified = props.resumeStatus === RESUME_STATUSES.MODIFIED;
    return isModified ? 'Резюме скорректировано' : 'Оригинальное резюме';
});

const showResumeWarning = computed(() => {
    return props.resumeStatus === RESUME_STATUSES.MODIFIED;
});
</script>

<template>
    <GeneralRow>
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
                                :severity="getSkillLevelSeverity(skill.level)"
                                size="small"
                            />
                        </div>
                    </template>
                    <template #description>
                        <!-- Статус резюме -->
                        <div v-if="resumeStatusText" class="flex items-center gap-2 text-sm text-surface-500">
                            <i v-if="showResumeWarning" class="pi pi-exclamation-triangle" />
                            <i v-else class="pi pi-check" />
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
