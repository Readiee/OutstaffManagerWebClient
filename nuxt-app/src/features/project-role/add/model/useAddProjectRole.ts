import { ref } from 'vue';
import type { ProjectRole } from '@entities/project-role';
import { addProjectRole } from '../api';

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
