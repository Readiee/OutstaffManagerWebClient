import { apiClient } from '@shared';

/**
 * Удалить роль из проекта
 * DELETE /project/:projectId/role/:roleId
 */
export async function deleteProjectRole(projectId: number, roleId: number): Promise<void> {
    await apiClient(`/project/${projectId}/role/${roleId}`, {
        method: 'DELETE'
    });
}

