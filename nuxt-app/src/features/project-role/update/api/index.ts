import { apiClient } from '@shared';
import type { ProjectRole } from '@entities/project-role';
import { mapRole } from '@entities/project-role/api/mappers';
import type { RoleBackend } from '@entities/project-role/api/types';

export type UpdateRoleDescriptionDTO = {
    description?: string;
};

/**
 * Обновить описание роли
 * PATCH /project/:projectId/role/:roleId
 */
export async function updateProjectRole(projectId: number, roleId: number, data: UpdateRoleDescriptionDTO): Promise<ProjectRole> {
    const response = await apiClient<RoleBackend>(`/project/${projectId}/role/${roleId}`, {
        method: 'PATCH',
        body: {
            description: data.description
        }
    });
    return mapRole(response);
}

