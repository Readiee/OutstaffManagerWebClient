import { updateProjectRole, type UpdateRoleDescriptionDTO } from '../api';
import type { ProjectRole } from '@entities/project-role';

export const useUpdateProjectRole = () => {
    const loading = ref(false);

    const updateRoleDescription = async (projectId: number, roleId: number, description: string): Promise<ProjectRole | null> => {
        try {
            loading.value = true;
            const dto: UpdateRoleDescriptionDTO = { description };
            return await updateProjectRole(projectId, roleId, dto);
        } catch (e) {
            console.error('Failed to update project role description', e);
            return null;
        } finally {
            loading.value = false;
        }
    };

    return {
        updateRoleDescription,
        loading
    };
};
