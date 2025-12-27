<script setup lang="ts">
import { ref, watch } from 'vue';
import type { WorkExperience } from "@entities/work-experience";
import { updateWorkExperience } from "../api";

interface Props {
    workExperience: WorkExperience;
    employeeId: number;
}

const props = defineProps<Props>();

// Local state for editing
const jobTitle = ref(props.workExperience.jobTitle);
const company = ref(props.workExperience.company);
const location = ref(props.workExperience.location);
const startDate = ref(props.workExperience.startDate);
const endDate = ref(props.workExperience.endDate);
const currentJob = ref(props.workExperience.currentJob);
const description = ref(props.workExperience.description || '');

const isLoading = ref(false);
const isDirty = ref(false);

// Watch for prop changes to update local state if parent refreshes
watch(() => props.workExperience, (newVal) => {
    jobTitle.value = newVal.jobTitle;
    company.value = newVal.company;
    location.value = newVal.location;
    startDate.value = newVal.startDate;
    endDate.value = newVal.endDate;
    currentJob.value = newVal.currentJob;
    description.value = newVal.description || '';
    isDirty.value = false;
});

const markDirty = () => {
    isDirty.value = true;
};

const handleSave = async () => {
    if (!isDirty.value) return;
    
    isLoading.value = true;
    try {
        await updateWorkExperience(props.employeeId, props.workExperience.id, {
            jobTitle: jobTitle.value,
            company: company.value,
            location: location.value,
            startDate: startDate.value,
            endDate: endDate.value,
            currentJob: currentJob.value,
            description: description.value
        });
        isDirty.value = false;
    } catch (e) {
        console.error('Failed to update work experience', e);
    } finally {
        isLoading.value = false;
    }
};
</script>

<template>
    <div class="border border-surface-200 dark:border-surface-700 rounded-lg p-4 bg-surface-0 dark:bg-surface-800">
        <div class="flex flex-col gap-3">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                <InputText v-model="jobTitle" placeholder="Должность" @input="markDirty"/>
                <InputText v-model="company" placeholder="Компания" @input="markDirty"/>
                <InputText v-model="location" placeholder="Локация" @input="markDirty"/>
                <div class="grid grid-cols-2 gap-3">
                    <InputText v-model="startDate" placeholder="Начало (YYYY)" @input="markDirty"/>
                    <InputText v-model="endDate" placeholder="Окончание (YYYY)" @input="markDirty"/>
                </div>
            </div>
            
            <div class="flex items-center gap-2">
                <Checkbox v-model="currentJob" :binary="true" inputId="currJobEdit" @change="markDirty"/>
                <label for="currJobEdit">Текущее место работы</label>
            </div>

            <Textarea 
                v-model="description" 
                rows="3" 
                placeholder="Описание опыта работы..."
                @input="markDirty"
            />
        </div>

        <div class="flex justify-between items-center mt-3">
            <Button 
                v-if="isDirty" 
                label="Сохранить" 
                size="small" 
                :loading="isLoading" 
                @click="handleSave"
            />
            <div v-else></div> <!-- Spacer -->
            
            <!-- Actions slot (Delete button from parent) -->
            <slot name="actions" />
        </div>
    </div>
</template>

