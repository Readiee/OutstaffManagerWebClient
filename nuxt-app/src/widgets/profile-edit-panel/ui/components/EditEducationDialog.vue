<script setup lang="ts">
import {ref, watch, computed} from 'vue';
import type {Education} from '@entities/education';
import {useUpdateEducation} from '../../model/useUpdateEducation';

const props = defineProps<{ visible: boolean; education: Education | null; employeeId: number }>();
const emit = defineEmits<{ (e: 'close'): void; (e: 'updated'): void }>();

const form = ref({
    institution: '',
    location: '',
    degree: '',
    field: '',
    grade: '',
    startDate: '',
    endDate: '',
    currentEducation: false,
    description: ''
});

watch(() => props.education, (e) => {
    if (e) {
        form.value = {
            institution: e.institution,
            location: e.location,
            degree: e.degree,
            field: e.field,
            grade: e.grade ?? '',
            startDate: e.startDate,
            endDate: e.endDate,
            currentEducation: e.currentEducation,
            description: e.description ?? ''
        };
    }
}, {immediate: true});

const {update, isLoading, error} = useUpdateEducation();

const handleSave = async () => {
    if (!props.education) return;
    const res = await update(props.employeeId, props.education.id, {
        institution: form.value.institution,
        location: form.value.location,
        degree: form.value.degree,
        field: form.value.field,
        grade: form.value.grade || undefined,
        startDate: form.value.startDate,
        endDate: form.value.endDate,
        currentEducation: form.value.currentEducation,
        description: form.value.description || undefined,
    });
    if (res) {
        emit('updated');
        emit('close');
    }
};
</script>

<template>
    <Dialog :visible="visible" modal header="Редактировать образование" @update:visible="() => emit('close')">
        <div class="space-y-3 w-[30rem] max-w-full">
            <div class="grid grid-cols-2 gap-3">
                <InputText v-model="form.institution" placeholder="Институт"/>
                <InputText v-model="form.location" placeholder="Локация"/>
            </div>
            <div class="grid grid-cols-2 gap-3">
                <InputText v-model="form.degree" placeholder="Степень"/>
                <InputText v-model="form.field" placeholder="Направление"/>
            </div>
            <InputText v-model="form.grade" placeholder="Средняя оценка (необязательно)"/>
            <div class="grid grid-cols-2 gap-3">
                <InputText v-model="form.startDate" placeholder="Начало (YYYY)"/>
                <InputText v-model="form.endDate" placeholder="Окончание (YYYY)"/>
            </div>
            <div class="flex items-center gap-2">
                <Checkbox v-model="form.currentEducation" :binary="true" inputId="currEdu"/>
                <label for="currEdu">Текущее обучение</label>
            </div>
            <Textarea v-model="form.description" rows="3" placeholder="Описание (необязательно)"/>
            <Message v-if="error" severity="error" :closable="false">{{ error }}</Message>
            <div class="flex justify-end gap-2">
                <Button label="Отмена" severity="secondary" outlined @click="emit('close')"/>
                <Button label="Сохранить" :loading="isLoading" @click="handleSave"/>
            </div>
        </div>
    </Dialog>
</template>
