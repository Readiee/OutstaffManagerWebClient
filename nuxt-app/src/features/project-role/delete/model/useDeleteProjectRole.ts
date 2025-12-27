import { ref } from 'vue';
import { deleteProjectRole } from '../api';

export function useDeleteProjectRole() {
    const isDeleting = ref(false);
    const error = ref<string | null>(null);

    const deleteRole = async (projectId: number, roleId: number): Promise<boolean> => {
        isDeleting.value = true;
        error.value = null;
        
        try {
            await deleteProjectRole(projectId, roleId);
            return true;
        } catch (e) {
            error.value = 'Ошибка при удалении роли';
            return false;
        } finally {
            isDeleting.value = false;
        }
    };

    return {
        deleteRole,
        isDeleting,
        error
    };
}
