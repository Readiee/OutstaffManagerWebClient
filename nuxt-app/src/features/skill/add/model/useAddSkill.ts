import { ref } from 'vue';
import type { Skill } from '@entities/skill';
import type { SkillLevel } from '@shared';
import { addSkillToRole as addSkillToRoleApi, addSkillToEmployee as addSkillToEmployeeApi, getAvailableSkills } from '../api';

export function useAddSkill() {
    const isAdding = ref(false);
    const error = ref<string | null>(null);
    const availableSkills = ref<{ name: string; id: number }[]>([]);
    const isLoadingSkills = ref(false);

    const loadAvailableSkills = async () => {
        isLoadingSkills.value = true;
        try {
            availableSkills.value = await getAvailableSkills();
        } catch (e) {
            error.value = 'Ошибка при загрузке доступных навыков';
        } finally {
            isLoadingSkills.value = false;
        }
    };

    const addSkillToRole = async (roleId: number, skillName: string, level: SkillLevel, description?: string): Promise<Skill | null> => {
        isAdding.value = true;
        error.value = null;
        
        try {
            const skillData = {
                name: skillName,
                level,
                description,
                maxLength: description?.length || 100
            };
            
            return await addSkillToRoleApi(roleId, skillData);
        } catch (e) {
            error.value = 'Ошибка при добавлении навыка в роль';
            return null;
        } finally {
            isAdding.value = false;
        }
    };

    const addSkillToEmployee = async (employeeId: number, skillName: string, level: SkillLevel, description?: string): Promise<Skill | null> => {
        isAdding.value = true;
        error.value = null;
        
        try {
            const skillData = {
                name: skillName,
                level,
                description,
                maxLength: description?.length || 100
            };
            
            return await addSkillToEmployeeApi(employeeId, skillData);
        } catch (e) {
            error.value = 'Ошибка при добавлении навыка для сотрудника';
            return null;
        } finally {
            isAdding.value = false;
        }
    };

    return {
        addSkillToRole,
        addSkillToEmployee,
        loadAvailableSkills,
        isAdding,
        isLoadingSkills,
        error,
        availableSkills
    };
}
