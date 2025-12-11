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
