import { apiClient } from '@shared';
import type { ProjectRole } from '@entities/project-role';
import { mapRole } from '@entities/project-role/api/mappers';
import type { CreateRoleDTO, RoleBackend } from '@entities/project-role/api/types';

/**
 * Добавить роль в проект
 * POST /api/projects/:projectId/roles
 */
export async function addProjectRole(projectId: number, roleTitle: string): Promise<ProjectRole> {
    const data: CreateRoleDTO = {
        name: roleTitle,
        project_id: projectId
    };

    const response = await apiClient<RoleBackend>(`/project/${projectId}/role`, {
        method: 'POST',
        body: data
    });
    
    return mapRole(response);
}
