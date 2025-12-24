<script setup lang="ts">
import { ref, watch } from 'vue';
import type { Education } from '@entities/education';
import { updateEducation } from '../api';

interface Props {
    education: Education;
    employeeId: number;
}

const props = defineProps<Props>();

// Local state
const institution = ref(props.education.institution);
const location = ref(props.education.location);
const degree = ref(props.education.degree);
const field = ref(props.education.field);
const grade = ref(props.education.grade || '');
const startDate = ref(props.education.startDate);
const endDate = ref(props.education.endDate);
const currentEducation = ref(props.education.currentEducation);
const description = ref(props.education.description || '');

const isLoading = ref(false);
const isDirty = ref(false);

watch(() => props.education, (newVal) => {
    institution.value = newVal.institution;
    location.value = newVal.location;
    degree.value = newVal.degree;
    field.value = newVal.field;
    grade.value = newVal.grade || '';
    startDate.value = newVal.startDate;
    endDate.value = newVal.endDate;
    currentEducation.value = newVal.currentEducation;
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
        await updateEducation(props.employeeId, props.education.id, {
            institution: institution.value,
            location: location.value,
            degree: degree.value,
            field: field.value,
            grade: grade.value || undefined,
            startDate: startDate.value,
            endDate: endDate.value,
            currentEducation: currentEducation.value,
            description: description.value || undefined
        });
        isDirty.value = false;
    } catch (e) {
        console.error('Failed to update education', e);
    } finally {
        isLoading.value = false;
    }
};
</script>

<template>
    <div class="border border-surface-200 dark:border-surface-700 rounded-lg p-4 bg-surface-0 dark:bg-surface-800">
        <div class="flex flex-col gap-3">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                <InputText v-model="institution" placeholder="Институт" @input="markDirty"/>
                <InputText v-model="location" placeholder="Локация" @input="markDirty"/>
                <InputText v-model="degree" placeholder="Степень" @input="markDirty"/>
                <InputText v-model="field" placeholder="Направление" @input="markDirty"/>
                <InputText v-model="grade" placeholder="Средняя оценка" @input="markDirty"/>
                
                <div class="grid grid-cols-2 gap-3">
                    <InputText v-model="startDate" placeholder="Начало (YYYY)" @input="markDirty"/>
                    <InputText v-model="endDate" placeholder="Окончание (YYYY)" @input="markDirty"/>
                </div>
            </div>

            <div class="flex items-center gap-2">
                <Checkbox v-model="currentEducation" :binary="true" inputId="currEduEdit" @change="markDirty"/>
                <label for="currEduEdit">Текущее обучение</label>
            </div>

            <Textarea 
                v-model="description" 
                rows="3" 
                placeholder="Описание образования..."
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

            <!-- Actions slot -->
            <slot name="actions" />
        </div>
    </div>
</template>