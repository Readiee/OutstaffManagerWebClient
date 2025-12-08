import { ref } from 'vue';
import type { Project } from '@entities/project';
import { createDraftProject } from '../api';

export function useCreateDraftProject() {
    const isCreating = ref(false);
    const error = ref<string | null>(null);

    const createDraft = async (companyId: number, companyName: string): Promise<Project | null> => {
        isCreating.value = true;
        error.value = null;
        
        try {
            const project = await createDraftProject(companyId, companyName);
            return project;
        } catch (e) {
            error.value = 'Ошибка при создании проекта';
            return null;
        } finally {
            isCreating.value = false;
        }
    };

    return {
        createDraft,
        isCreating,
        error
    };
}
