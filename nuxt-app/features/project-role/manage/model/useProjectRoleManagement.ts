import { ref } from 'vue';
import type { ProjectRole } from '@entities/project-role';
import { addProjectRole, deleteProjectRole } from '../api';

export function useAddProjectRole() {
    const isAdding = ref(false);
    const error = ref<string | null>(null);

    const addRole = async (projectId: number, roleTitle: string): Promise<ProjectRole | null> => {
        isAdding.value = true;
        error.value = null;
        
        try {
            const role = await addProjectRole(projectId, roleTitle);
            return role;
        } catch (e) {
            error.value = 'Ошибка при добавлении роли';
            return null;
        } finally {
            isAdding.value = false;
        }
    };

    return {
        addRole,
        isAdding,
        error
    };
}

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
