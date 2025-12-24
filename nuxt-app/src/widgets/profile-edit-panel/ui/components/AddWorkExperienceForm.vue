<script setup lang="ts">
import {ref} from 'vue';
// TODO: swap to real composable/API when backend is ready
import {addWorkExperienceToEmployee} from '@features/work-experience/add/api/requests';

const props = defineProps<{ employeeId: number }>();
const emit = defineEmits<{ (e: 'added'): void; (e: 'cancel'): void; }>();

const jobTitle = ref('');
const company = ref('');
const location = ref('');
const startDate = ref('');
const endDate = ref('');
const currentJob = ref(false);
const description = ref('');
const isLoading = ref(false);
const error = ref<string | null>(null);

const handleAdd = async () => {
    try {
        isLoading.value = true;
        error.value = null;
        const result = await addWorkExperienceToEmployee(props.employeeId, {
            id: 0, // ignored in mock
            jobTitle: jobTitle.value,
            company: company.value,
            location: location.value,
            startDate: startDate.value,
            endDate: endDate.value,
            currentJob: currentJob.value,
            description: description.value || undefined,
        });
        if (result) {
            emit('added');
            jobTitle.value = '';
            company.value = '';
            location.value = '';
            startDate.value = '';
            endDate.value = '';
            currentJob.value = false;
            description.value = '';
        }
    } catch (e) {
        error.value = 'Не удалось добавить опыт работы';
    } finally {
        isLoading.value = false;
    }
};
</script>

<template>
    <div class="border border-surface-200 dark:border-surface-700 rounded-lg p-4 bg-surface-0 dark:bg-surface-800">
        <h4 class="text-base font-semibold mb-3">Добавить опыт работы</h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <InputText v-model="jobTitle" placeholder="Должность"/>
            <InputText v-model="company" placeholder="Компания"/>
            <InputText v-model="location" placeholder="Локация"/>
            <div class="grid grid-cols-2 gap-3">
                <InputText v-model="startDate" placeholder="Начало (YYYY)"/>
                <InputText v-model="endDate" placeholder="Окончание (YYYY)"/>
            </div>
            <div class="flex items-center gap-2">
                <Checkbox v-model="currentJob" :binary="true" inputId="currentJob"/>
                <label for="currentJob">Текущее место работы</label>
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
