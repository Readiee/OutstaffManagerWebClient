import { ref } from 'vue';
import type { Project } from '@entities/project';
import { createDraftProject } from '../api';
import { useSessionStore } from '@entities/session';

export function useCreateDraftProject() {
    const isCreating = ref(false);
    const error = ref<string | null>(null);
    const sessionStore = useSessionStore();

    const createDraft = async (companyId: number, companyName: string): Promise<Project | null> => {
        if (!sessionStore.user?.id) {
            error.value = 'Пользователь не авторизован';
            return null;
        }

        isCreating.value = true;
        error.value = null;
        
        try {
            const project = await createDraftProject(companyId, companyName, sessionStore.user.id);
            return project;
        } catch (e) {
            console.error(e);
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
