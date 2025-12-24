<script setup lang="ts">
import {ref} from 'vue';
// TODO: swap to real API when backend is ready
import {addCertificationToEmployee} from '@features/certification/add/api/requests';

const props = defineProps<{ employeeId: number }>();
const emit = defineEmits<{ (e: 'added'): void; (e: 'cancel'): void; }>();

const name = ref('');
const issuer = ref('');
const date = ref('');
const link = ref('');

const isLoading = ref(false);
const error = ref<string | null>(null);

const handleAdd = async () => {
    try {
        isLoading.value = true;
        error.value = null;
        const res = await addCertificationToEmployee(props.employeeId, {
            id: 0,
            name: name.value,
            issuer: issuer.value,
            date: date.value,
            link: link.value || undefined,
        });
        if (res) {
            emit('added');
            name.value = '';
            issuer.value = '';
            date.value = '';
            link.value = '';
        }
    } catch (e) {
        error.value = 'Не удалось добавить сертификат';
    } finally {
        isLoading.value = false;
    }
};
</script>

<template>
    <div class="border border-surface-200 dark:border-surface-700 rounded-lg p-4 bg-surface-0 dark:bg-surface-800">
        <h4 class="text-base font-semibold mb-3">Добавить сертификат</h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <InputText v-model="name" placeholder="Название"/>
            <InputText v-model="issuer" placeholder="Выдавшая организация"/>
            <InputText v-model="date" placeholder="Дата (YYYY)"/>
            <InputText v-model="link" placeholder="Ссылка (необязательно)"/>
        </div>
        <div class="flex gap-2 mt-3">
            <Button label="Добавить" :loading="isLoading" @click="handleAdd"/>
            <Button label="Отмена" severity="secondary" outlined @click="$emit('cancel')"/>
            <Message v-if="error" severity="error" :closable="false">{{ error }}</Message>
        </div>
    </div>
</template>
