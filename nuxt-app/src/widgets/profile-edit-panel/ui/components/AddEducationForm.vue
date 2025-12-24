<script setup lang="ts">
import {ref} from 'vue';
// TODO: swap to real API when backend is ready
import {addEducationToEmployee} from '@features/education/add/api/requests';

const props = defineProps<{ employeeId: number }>();
const emit = defineEmits<{ (e: 'added'): void; (e: 'cancel'): void; }>();

const institution = ref('');
const location = ref('');
const degree = ref('');
const field = ref('');
const grade = ref('');
const startDate = ref('');
const endDate = ref('');
const currentEducation = ref(false);
const description = ref('');

const isLoading = ref(false);
const error = ref<string | null>(null);

const handleAdd = async () => {
    try {
        isLoading.value = true;
        error.value = null;
        const res = await addEducationToEmployee(props.employeeId, {
            id: 0,
            institution: institution.value,
            location: location.value,
            degree: degree.value,
            field: field.value,
            grade: grade.value || undefined,
            startDate: startDate.value,
            endDate: endDate.value,
            currentEducation: currentEducation.value,
            description: description.value || undefined,
        });
        if (res) {
            emit('added');
            institution.value = '';
            location.value = '';
            degree.value = '';
            field.value = '';
            grade.value = '';
            startDate.value = '';
            endDate.value = '';
            currentEducation.value = false;
            description.value = '';
        }
    } catch (e) {
        error.value = 'Не удалось добавить образование';
    } finally {
        isLoading.value = false;
    }
};
</script>

<template>
    <div class="border border-surface-200 dark:border-surface-700 rounded-lg p-4 bg-surface-0 dark:bg-surface-800">
        <h4 class="text-base font-semibold mb-3">Добавить образование</h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <InputText v-model="institution" placeholder="Институт"/>
            <InputText v-model="location" placeholder="Локация"/>
            <InputText v-model="degree" placeholder="Степень"/>
            <InputText v-model="field" placeholder="Направление"/>
            <InputText v-model="grade" placeholder="Средняя оценка (необязательно)"/>
            <div class="grid grid-cols-2 gap-3">
                <InputText v-model="startDate" placeholder="Начало (YYYY)"/>
                <InputText v-model="endDate" placeholder="Окончание (YYYY)"/>
            </div>
            <div class="flex items-center gap-2">
                <Checkbox v-model="currentEducation" :binary="true" inputId="currEduAdd"/>
                <label for="currEduAdd">Текущее обучение</label>
            </div>
            <Textarea v-model="description" rows="3" placeholder="Описание (необязательно)"/>
        </div>
        <div class="flex gap-2 mt-3">
            <Button label="Добавить" :loading="isLoading" @click="handleAdd"/>
            <Button label="Отмена" severity="secondary" outlined @click="$emit('cancel')"/>
            <Message v-if="error" severity="error" :closable="false">{{ error }}</Message>
        </div>
    </div>
</template>
