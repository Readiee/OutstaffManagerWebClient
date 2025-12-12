import { apiClient } from '@shared';
import type { UpdateRoleDTO } from '@entities/project-role/api/types';

/**
 * Обновить роль
 * PUT /role/:id
 */
export async function updateProjectRole(id: number, projectId: number, data: Omit<UpdateRoleDTO, 'project_id'>): Promise<void> {
    await apiClient(`/role/${id}`, {
        method: 'PUT',
        body: {
            ...data,
            project_id: projectId
        }
    });
}
