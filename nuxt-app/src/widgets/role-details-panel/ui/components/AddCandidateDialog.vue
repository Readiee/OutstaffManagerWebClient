<script setup lang="ts">
import { useEmployees } from '@entities/employee';
import { getSkillLevelSeverity, SKILL_LEVELS, type SkillLevel } from '@shared';
import { useAssignCandidateToRole } from '@features/candidate';
import type { Skill } from '@entities/skill';
import { ref, computed, watch } from 'vue';

const props = defineProps<{
    roleId: number;
    projectId: number;
    skillRequirements: Skill[];
    existingCandidates?: { id: number; name: string; originalEmployeeId?: number }[];
}>();

const emit = defineEmits<{
    (e: 'added'): void;
}>();

const visible = defineModel<boolean>('visible');

const searchQuery = ref('');
const selectedFilterKeys = ref<Set<string>>(new Set());
const { employees, loading, fetchEmployees } = useEmployees();
const addingEmployees = ref<Set<number>>(new Set());
const addedEmployees = ref<Set<number>>(new Set());
const { assignCandidate } = useAssignCandidateToRole();

const LEVEL_HIERARCHY: Record<SkillLevel, SkillLevel[]> = {
    [SKILL_LEVELS.SENIOR]: [SKILL_LEVELS.SENIOR, SKILL_LEVELS.MIDDLE],
    [SKILL_LEVELS.MIDDLE]: [SKILL_LEVELS.MIDDLE, SKILL_LEVELS.JUNIOR],
    [SKILL_LEVELS.JUNIOR]: [SKILL_LEVELS.JUNIOR],
    [SKILL_LEVELS.ANY]: [SKILL_LEVELS.JUNIOR], 
};

type FilterOption = {
    label: string;
    skillName: string;
    skillId: number;
    level: SkillLevel;
    key: string;
};

const availableFilters = computed(() => {
    const filters: FilterOption[] = [];
    
    props.skillRequirements.forEach(req => {
        const skillName = (req as any).skill?.name || req.name;
        const skillId = (req as any).skill?.id || req.id;
        const reqLevel = req.level as SkillLevel;
        
        const levels = LEVEL_HIERARCHY[reqLevel] || [];
        
        levels.forEach(level => {
            const key = `${skillName}:${level}`;
            if (!filters.some(f => f.key === key)) {
                filters.push({
                    label: `${skillName} ${level}`,
                    skillName: skillName,
                    skillId: skillId,
                    level: level,
                    key: key
                });
            }
        });
    });
    
    return filters;
});

const toggleFilter = (filter: FilterOption) => {
    if (selectedFilterKeys.value.has(filter.key)) {
        selectedFilterKeys.value.delete(filter.key);
    } else {
        selectedFilterKeys.value.add(filter.key);
    }
    loadEmployees();
};

const filteredEmployees = computed(() => {
    let result = employees.value;

    if (props.existingCandidates?.length) {
        const existingIds = new Set(
            props.existingCandidates
                .map(c => c.originalEmployeeId)
                .filter(id => id != null)
                .map(id => Number(id))
        );
        
        const existingNames = new Set(
            props.existingCandidates.map(c => c.name.toLowerCase().trim())
        );

        result = result.filter(emp => {
            // First check by ID if possible
            if (existingIds.has(Number(emp.id))) return false;
            // Fallback check by Name (if ID check didn't catch it)
            if (existingNames.has(emp.name.toLowerCase().trim())) return false;

            return true;
        });
    }

    return result;
});

const loadEmployees = async () => {
    const activeFilters = availableFilters.value
        .filter(f => selectedFilterKeys.value.has(f.key))
        .map(f => ({
            id: f.skillId,
            level: f.level
        }));

    await fetchEmployees({
        skills: activeFilters.length > 0 ? activeFilters : undefined
    });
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

const clearSearch = () => {
    searchQuery.value = '';
    // selectedFilterKeys.value.clear();
    // loadEmployees(); // If search was backend, we'd call this
};

watch(visible, (isVisible) => {
    if (isVisible) {
        // selectedFilterKeys.value.clear(); 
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
        :style="{ width: '50rem', height: '50rem' }"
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
            <div class="flex flex-wrap gap-2" v-if="availableFilters.length > 0">
                <div class="w-full text-sm text-surface-500 mb-1">Фильтры по навыкам:</div>
                <Chip 
                    v-for="filter in availableFilters" 
                    :key="filter.key"
                    :label="filter.label"
                    class="cursor-pointer transition-colors duration-200"
                    :class="selectedFilterKeys.has(filter.key) ? 'bg-primary text-white' : 'bg-surface-100 hover:bg-surface-200 dark:bg-surface-800 dark:hover:bg-surface-700'"
                    @click="toggleFilter(filter)"
                />
            </div>
        </div>
        
        <div v-if="loading" class="flex justify-center py-8">
            <ProgressSpinner />
        </div>
        
        <div v-else class="h-full overflow-y-auto space-y-2">
            <div 
                v-for="employee in filteredEmployees" 
                :key="employee.id"
                class="flex items-center justify-between p-3 border border-surface-200 dark:border-surface-700 rounded-lg"
            >
                <!-- TODO: UI: wrap to CandidateCard -->
                <div class="flex items-center gap-3 flex-1 min-w-0">
                    <Avatar 
                        :image="employee.avatar.startsWith('http') ? employee.avatar : 'https://i.sstatic.net/SE2cv.jpg'"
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
