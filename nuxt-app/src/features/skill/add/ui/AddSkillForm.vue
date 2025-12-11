<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useAddSkill } from '../model/useAddSkill';
import { SKILL_LEVELS } from '@shared';
import type { SkillLevel } from '@shared';
import { getSkillLevelLabel } from '@shared';

const props = defineProps<{
    roleId: number;
}>();

const emit = defineEmits<{
    (e: 'added', skill: any): void;
    (e: 'cancel'): void;
}>();

const { addSkill, loadAvailableSkills, isAdding, isLoadingSkills, error, availableSkills } = useAddSkill();

const selectedSkill = ref<string>('');
const selectedLevel = ref<{ label: string; value: SkillLevel } | null>(null);
const description = ref<string>('');

onMounted(() => {
    loadAvailableSkills();
});

const handleAdd = async () => {
    if (!selectedSkill.value) {
        error.value = 'Выберите навык';
        return;
    }
    
    if (!selectedLevel.value) {
        error.value = 'Выберите уровень';
        return;
    }

    const result = await addSkill(props.roleId, selectedSkill.value, selectedLevel.value.value, description.value);
    
    if (result) {
        emit('added', result);
        // Reset form
        selectedSkill.value = '';
        selectedLevel.value = null;
        description.value = '';
    }
};

const handleCancel = () => {
    emit('cancel');
};

const skillOptions = computed(() => 
    availableSkills.value.map(skill => ({
        label: skill.name,
        value: skill.name
    }))
);

const levelOptions = computed(() => 
    Object.values(SKILL_LEVELS).map(level => ({
        label: getSkillLevelLabel(level),
        value: level
    }))
);
</script>

<template>
    <div class="border border-surface-200 dark:border-surface-700 rounded-lg p-6 bg-surface-0 dark:bg-surface-800">
        <h3 class="text-lg font-semibold text-surface-900 dark:text-surface-0 mb-4">
            Добавить навык
        </h3>
        
        <div class="space-y-4">
            <!-- Skill and Level dropdowns -->
            <div class="grid grid-cols-7 gap-4">
                <div class="col-span-4">
                    <label class="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
                        Навык
                    </label>
                    <Select 
                        v-model="selectedSkill"
                        :options="skillOptions"
                        optionLabel="label"
                        placeholder="Выберите навык"
                        :loading="isLoadingSkills"
                        class="w-full"
                    />
                </div>
                
                <div class="col-span-3">
                    <label class="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
                        Уровень
                    </label>
                    <Select 
                        v-model="selectedLevel"
                        :options="levelOptions"
                        optionLabel="label"
                        placeholder="Выберите уровень"
                        class="w-full"
                    />
                </div>
            </div>
            
            <!-- Description textarea -->
            <div>
                <label class="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
                    Описание
                </label>
                <Textarea 
                    v-model="description"
                    placeholder="Какое-то дополнительное описание к скиллу (max_length = N)"
                    :auto-resize="true"
                    rows="3"
                    class="w-full"
                />
            </div>
            
            <!-- Error message -->
            <Message v-if="error" severity="error" :closable="false">
                {{ error }}
            </Message>
            
            <!-- Action buttons -->
            <div class="flex justify-start gap-2 pt-2">
                <Button 
                    label="Добавить" 
                    :loading="isAdding"
                    @click="handleAdd"
                />
                <Button 
                    label="Отмена" 
                    severity="secondary" 
                    outlined
                    @click="handleCancel"
                />
            </div>
        </div>
    </div>
</template>
