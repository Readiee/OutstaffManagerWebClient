import { ref } from 'vue';
import type { Project } from '@entities/project';
import { updateProject } from '../api';

export function useUpdateProject() {
    const isUpdating = ref(false);
    const error = ref<string | null>(null);

    const update = async (id: number, data: Partial<Project>): Promise<Project | null> => {
        isUpdating.value = true;
        error.value = null;
        
        try {
            const project = await updateProject(id, data);
            return project;
        } catch (e) {
            error.value = 'Ошибка при обновлении проекта';
            return null;
        } finally {
            isUpdating.value = false;
        }
    };

    return {
        updateProject: update,
        isUpdating,
        error
    };
}
