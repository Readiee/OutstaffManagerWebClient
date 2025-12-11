import { apiClient } from '@shared';
import type { ProjectRole } from '../model/types';
import { mapRole } from './mappers';
import type { RoleResponse } from './types';


/**
 * Получить роли проекта
 * GET /project/:projectId/role
 */
export async function getProjectRoles(projectId: number): Promise<ProjectRole[]> {
    const response = await apiClient<RoleResponse[]>(`/project/${projectId}/role`, {
        method: 'GET'
    });
    return response.map(mapRole);
}

/**
 * Получить роли проекта (для сотрудника)
 * GET /project/:projectId/role
 */
export async function getEmployeeProjectRoles(projectId: number): Promise<ProjectRole[]> {
    return getProjectRoles(projectId);
}

/**
 * Получить роли проекта (для клиента)
 * GET /project/:projectId/role
 */
export async function getClientProjectRoles(projectId: number): Promise<ProjectRole[]> {
    return getProjectRoles(projectId);
}

