<script setup lang="ts">
import type { Employee } from '../model/types';
import { pluralizeProjects } from '@shared';

const props = defineProps<{
    employee: Employee;
}>();

</script>

<template>
    <GeneralRow class="cursor-pointer">
        <template #start>
            <TheAvatarWithText 
                :image="employee.avatar" 
                :name="employee.name" 
                :description="pluralizeProjects(employee.projectsCount)" 
                avatarSize="small"
            />
        </template>
        <template #end>
            <i class="pi pi-chevron-right text-surface-400 ml-2"></i>
        </template>
    </GeneralRow>
</template>
