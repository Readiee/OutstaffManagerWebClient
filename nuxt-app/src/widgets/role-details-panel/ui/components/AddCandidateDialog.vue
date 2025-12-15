<script setup lang="ts">
import type { Employee } from '@entities/employee/model/types';
import { getEmployees } from '@entities/employee';
import { getSkillLevelSeverity } from '@shared';
import { useAssignCandidateToRole } from '@features/candidate';
import { ref, computed, watch } from 'vue';

const props = defineProps<{
    roleId: number;
    projectId: number;
}>();

const emit = defineEmits<{
    (e: 'added'): void;
}>();

const visible = defineModel<boolean>('visible');

const searchQuery = ref('');
const selectedSkills = ref<string[]>([]);
const employees = ref<Employee[]>([]);
const loading = ref(false);
const addingEmployees = ref<Set<number>>(new Set());
const addedEmployees = ref<Set<number>>(new Set());

const { assignCandidate } = useAssignCandidateToRole();

const availableSkillFilters = [
    'React Senior',
    'Senior Skill',
    'Middle Skill',
    'Junior Skill',
];

const filteredEmployees = computed(() => {
    let result = employees.value;
    
    if (searchQuery.value) {
        const query = searchQuery.value.toLowerCase();
        result = result.filter(emp => 
            emp.name.toLowerCase().includes(query)
        );
    }
    
    if (selectedSkills.value.length > 0) {
        result = result.filter(emp => 
            emp.skills?.some(skill => 
                selectedSkills.value.some(selected => 
                    skill.name.toLowerCase().includes(selected.toLowerCase())
                )
            )
        );
    }
    
    return result;
});

const loadEmployees = async () => {
    loading.value = true;
    employees.value = await getEmployees();
    loading.value = false;
};

const handleAddEmployee = async (employeeId: number) => {
    addingEmployees.value.add(employeeId);
    
    const success = await assignCandidate(props.roleId, employeeId);
    
    if (!success) {
        addingEmployees.value.delete(employeeId);
        return;
    }
    
    addingEmployees.value.delete(employeeId);
    addedEmployees.value.add(employeeId);
    
    emit('added');
};

const removeSkillFilter = (skill: string) => {
    selectedSkills.value = selectedSkills.value.filter(s => s !== skill);
};

const clearSearch = () => {
    searchQuery.value = '';
};

watch(visible, (isVisible) => {
    if (isVisible) {
        loadEmployees();
        addedEmployees.value.clear();
    }
});
</script>

<template>
    <Dialog 
        v-model:visible="visible" 
        modal 
        header="Добавить кандидата"
        :style="{ width: '50rem' }"
        :breakpoints="{ '960px': '75vw', '640px': '95vw' }"
    >
        <div class="mb-4">
            <IconField class="w-full mb-3">
                <InputIcon class="pi pi-search" />
                <InputText 
                    v-model="searchQuery" 
                    placeholder="Поиск" 
                    class="w-full"
                />
                <InputIcon v-if="searchQuery" class="pi pi-times cursor-pointer" @click="clearSearch" />
            </IconField>
            
            <!-- Skill Filters -->
            <div class="flex flex-wrap gap-2">
                <Chip 
                    v-for="skill in selectedSkills" 
                    :key="skill"
                    :label="skill"
                    removable
                    @remove="removeSkillFilter(skill)"
                    class="bg-primary text-white"
                />
            </div>
        </div>
        
        <div v-if="loading" class="flex justify-center py-8">
            <ProgressSpinner />
        </div>
        
        <div v-else class="h-96 overflow-y-auto space-y-2">
            <div 
                v-for="employee in filteredEmployees" 
                :key="employee.id"
                class="flex items-center justify-between p-3 border border-surface-200 dark:border-surface-700 rounded-lg"
            >
                <div class="flex items-center gap-3 flex-1 min-w-0">
                    <Avatar 
                        :image="employee.avatar"
                        :label="!employee.avatar ? employee.name.charAt(0).toUpperCase() : undefined"
                        size="small"
                        shape="circle"
                    />
                    <div class="flex-1 min-w-0">
                        <div class="font-medium text-surface-900 dark:text-surface-0 truncate">
                            {{ employee.name }}
                        </div>
                        <div v-if="employee.skills?.length" class="flex flex-wrap gap-1 mt-1">
                            <TheTag 
                                v-for="skill in employee.skills.slice(0, 6)" 
                                :key="skill.name"
                                :value="skill.name"
                                :severity="getSkillLevelSeverity(skill.level)"
                                size="small"
                            />
                        </div>
                    </div>
                </div>
                
                <Button 
                    v-if="addedEmployees.has(employee.id)"
                    label="Добавлен"
                    icon="pi pi-check"
                    severity="success"
                    size="small"
                    disabled
                />
                <Button 
                    v-else
                    :label="addingEmployees.has(employee.id) ? '' : 'Добавить'"
                    :icon="addingEmployees.has(employee.id) ? 'pi pi-spin pi-spinner' : 'pi pi-plus'"
                    severity="secondary"
                    outlined
                    size="small"
                    :loading="addingEmployees.has(employee.id)"
                    @click="handleAddEmployee(employee.id)"
                />
            </div>
        </div>
        
        <div v-if="!loading && filteredEmployees.length === 0" class="text-center py-8 text-surface-500">
            Сотрудники не найдены
        </div>
    </Dialog>
</template>
