import { mockProjectRoles } from '@entities/project-role';

/**
 * Удалить роль из проекта
 * TODO: DELETE /api/projects/:projectId/roles/:roleId
 */
export async function deleteProjectRole(projectId: number, roleId: number): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    // TODO: Заменить на API запрос: api.delete('/projects/' + projectId + '/roles/' + roleId)
    
    // TODO: Убрать манипуляцию с mock при подключении backend
    const index = mockProjectRoles.findIndex(r => r.id === roleId);
    if (index !== -1) {
        mockProjectRoles.splice(index, 1);
    }
}
