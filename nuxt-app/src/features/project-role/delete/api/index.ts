import { apiClient } from '@shared';

/**
 * Удалить роль из проекта
 * DELETE /role/:roleId
 */
export async function deleteProjectRole(roleId: number): Promise<void> {
    await apiClient(`/role/${roleId}`, {
        method: 'DELETE'
    });
}
