<script setup lang="ts">
import type { Project } from '@entities/project';
import type { Company } from '@entities/company';
import { formatIsoDate } from '@shared';
import { getProjectStatusSeverity } from '@shared';

defineProps<{
    project: Project;
    company: Company | null;
}>();

const router = useRouter();

const handleEdit = () => {
    // TODO: navigate to project edit page
    console.log('Edit project');
};
</script>

<template>
    <div class="p-4 bg-surface-50 dark:bg-surface-900 flex justify-between items-center">
        <div class="flex flex-col">
            <div class="flex items-center gap-3">
                <h1 class="text-2xl font-bold text-surface-900 dark:text-surface-0 mb-2">
                    {{ project.title }}
                </h1>
                <TheTag :value="project.status" :severity="getProjectStatusSeverity(project.status)" />
            </div>
            <div class="flex items-center gap-3 text-sm text-surface-600 dark:text-surface-400 mb-2">
                <span v-if="project.startDate">
                    Дата начала: {{ formatIsoDate(project.startDate) }}
                </span>
                <span class="text-surface-300">•</span>
                <span v-if="project.endDate">
                    Дата окончания: {{ formatIsoDate(project.endDate) }}
                </span>
                <span v-else>
                    Дата окончания: не указано
                </span>
            </div>
            <p v-if="project.description" class="text-surface-600 dark:text-surface-400 text-sm">
                {{ project.description }}
            </p> 
        </div>
        
        <Button 
            label="Редактировать" 
            icon="pi pi-pencil" 
            severity="primary"
            @click="handleEdit"
        />
    </div>
</template>
