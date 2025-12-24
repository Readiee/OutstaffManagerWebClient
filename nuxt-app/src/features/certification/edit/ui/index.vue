<script setup lang="ts">
import { ref, watch } from 'vue';
import type { Certification } from '@entities/certification';
import { updateCertification } from '../api';

interface Props {
    certification: Certification;
    employeeId: number;
}

const props = defineProps<Props>();

// Local state
const name = ref(props.certification.name);
const issuer = ref(props.certification.issuer);
const date = ref(props.certification.date);
const link = ref(props.certification.link || '');

const isLoading = ref(false);
const isDirty = ref(false);

watch(() => props.certification, (newVal) => {
    name.value = newVal.name;
    issuer.value = newVal.issuer;
    date.value = newVal.date;
    link.value = newVal.link || '';
    isDirty.value = false;
});

const markDirty = () => {
    isDirty.value = true;
};

const handleSave = async () => {
    if (!isDirty.value) return;

    isLoading.value = true;
    try {
        await updateCertification(props.employeeId, props.certification.id, {
            name: name.value,
            issuer: issuer.value,
            date: date.value,
            link: link.value || undefined
        });
        isDirty.value = false;
    } catch (e) {
        console.error('Failed to update certification', e);
    } finally {
        isLoading.value = false;
    }
};
</script>

<template>
    <div class="border border-surface-200 dark:border-surface-700 rounded-lg p-4 bg-surface-0 dark:bg-surface-800">
        <div class="flex flex-col gap-3">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                <InputText v-model="name" placeholder="Название" @input="markDirty"/>
                <InputText v-model="issuer" placeholder="Выдавшая организация" @input="markDirty"/>
                <InputText v-model="date" placeholder="Дата (YYYY)" @input="markDirty"/>
                <InputText v-model="link" placeholder="Ссылка (необязательно)" @input="markDirty"/>
            </div>
        </div>

        <div class="flex justify-between items-center mt-3">
            <Button 
                v-if="isDirty" 
                label="Сохранить" 
                size="small" 
                :loading="isLoading" 
                @click="handleSave"
            />
            <div v-else></div>

            <!-- Actions slot -->
            <slot name="actions" />
        </div>
    </div>
</template>
