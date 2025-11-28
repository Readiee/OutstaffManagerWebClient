<script setup lang="ts">
import type { Company } from '../model/types';
import { computed } from 'vue';
import { pluralizeProjects, PROJECT_STATUSES, getProjectStatusSeverity } from '@shared';

const props = defineProps<{
    company: Company;
}>();

const tags = computed(() => {
    const result = [];
    
    if (props.company.draftProjectsCount !== undefined && props.company.draftProjectsCount !== 0) {
        result.push({ 
            value: `${props.company.draftProjectsCount} черновик`, 
            severity: getProjectStatusSeverity(PROJECT_STATUSES.DRAFT)
        });
    }
    
    if (props.company.awaitingProjectsCount !== undefined && props.company.awaitingProjectsCount !== 0) {
        result.push({ 
            value: `${props.company.awaitingProjectsCount} ожидает`, 
            severity: getProjectStatusSeverity(PROJECT_STATUSES.AWAITING)
        });
    }
    
    if (props.company.approvalProjectsCount !== undefined && props.company.approvalProjectsCount !== 0) {
        result.push({ 
            value: `${props.company.approvalProjectsCount} на согласовании`, 
            severity: getProjectStatusSeverity(PROJECT_STATUSES.APPROVAL)
        });
    }
    
    if (props.company.activeProjectsCount !== undefined && props.company.activeProjectsCount !== 0) {
        result.push({ 
            value: `${props.company.activeProjectsCount} активный`, 
            severity: getProjectStatusSeverity(PROJECT_STATUSES.ACTIVE)
        });
    }
    
    return result;
});
</script>

<template>
    <GeneralRow class="cursor-pointer">
        <template #start>
            <TheAvatarWithText 
                :image="company.avatar" 
                :name="company.name" 
                :description="pluralizeProjects(company.projectsCount)" 
                avatarSize="small"
            />
        </template>
        
        <template #end>
            <div class="flex items-center gap-2">
                <TheTag
                    v-for="(tag, index) in tags" 
                    :key="index"
                    :value="tag.value" 
                    :severity="tag.severity"
                    size="small"
                />
                <i class="pi pi-chevron-right text-surface-400 ml-2"></i>
            </div>
        </template>
    </GeneralRow>
</template>
