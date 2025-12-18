<script setup lang="ts">
import {ref, computed} from 'vue';
// TODO: swap to real API when backend is ready
import {addSkillToEmployee} from '@features/skill/add/api/mock';
import {getEmployeeSkillsMock} from '@entities/skill/api/mock-data';
import {mapSkill, type SkillBackend} from '@entities/skill/api';
import type {Skill} from '@entities/skill';
import {SKILL_LEVELS} from '@shared';

const props = defineProps<{ employeeId: number }>();
const emit = defineEmits<{ (e: 'added'): void }>();

const selectedSkillId = ref<number | null>(null);
const level = ref<string>('junior');
const description = ref('');

// Simple temporary options using existing employee skills' names as suggestions
const existingSkills = computed<Skill[]>(() => getEmployeeSkillsMock(props.employeeId).map(mapSkill));

const isLoading = ref(false);
const error = ref<string | null>(null);

const handleAdd = async () => {
    if (!selectedSkillId.value) {
        error.value = 'Укажите ID навыка (временно)';
        return;
    }
    try {
        isLoading.value = true;
        error.value = null;
        const res = await addSkillToEmployee(props.employeeId, {
            skill_id: selectedSkillId.value,
            level: level.value as any,
            description: description.value || undefined,
        });
        if (res) {
            emit('added');
            selectedSkillId.value = null;
            level.value = 'junior';
            description.value = '';
        }
    } catch (e) {
        error.value = 'Не удалось добавить навык';
    } finally {
        isLoading.value = false;
    }
};
</script>

<template>
    <div class="border border-surface-200 dark:border-surface-700 rounded-lg p-4 bg-surface-0 dark:bg-surface-800">
        <h4 class="text-base font-semibold mb-3">Добавить навык (временно по ID)</h4>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            <InputNumber v-model="selectedSkillId" placeholder="ID навыка" :useGrouping="false"/>
            <Select v-model="level" :options="Object.values(SKILL_LEVELS)"/>
            <InputText v-model="description" placeholder="Описание (необязательно)"/>
        </div>
        <div class="flex gap-2 mt-3">
            <Button label="Добавить" :loading="isLoading" @click="handleAdd"/>
            <Message v-if="error" severity="error" :closable="false">{{ error }}</Message>
        </div>
    </div>
</template>
