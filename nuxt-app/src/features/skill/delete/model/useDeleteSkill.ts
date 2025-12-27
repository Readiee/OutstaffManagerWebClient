import { ref } from 'vue';
import { deleteSkillFromRole } from '../api';

export function useDeleteSkill() {
    const isDeleting = ref(false);
    const error = ref<string | null>(null);

    const deleteSkillFromRoleById = async (roleId: number, skillId: number): Promise<boolean> => {
        isDeleting.value = true;
        error.value = null;
        
        try {
            await deleteSkillFromRole(roleId, skillId);
            return true;
        } catch (e) {
            error.value = 'Ошибка при удалении навыка из роли';
            return false;
        } finally {
            isDeleting.value = false;
        }
    };

    return {
        deleteSkillFromRole: deleteSkillFromRoleById,
        isDeleting,
        error
    };
}
