// TODO: Заменить на реальные API-вызовы при подключении backend

import type { ProjectRole } from '@entities/project-role';
import { mockProjectRoles } from '@entities/project-role';

/**
 * Добавить роль в проект
 * TODO: POST /api/projects/:projectId/roles
 */
export async function addProjectRole(projectId: number, roleTitle: string): Promise<ProjectRole> {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    // TODO: Заменить на API запрос: api.post('/projects/' + projectId + '/roles', { title: roleTitle })
    const newRole: ProjectRole = {
        id: Date.now(),
        title: roleTitle,
        skills: [],
        candidatesCount: 0,
    };
    
    // TODO: Убрать манипуляцию с mock при подключении backend
    mockProjectRoles.push(newRole);
    
    return newRole;
}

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
