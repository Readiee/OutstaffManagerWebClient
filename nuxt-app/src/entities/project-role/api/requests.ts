import { apiClient } from '@shared';
import type { ProjectRole } from '../model/types';
import { mapRole } from './mappers';
import type { RoleBackend } from './types';

/**
 * Получить роли проекта
 * GET /project/:projectId/role
 */
export async function getProjectRoles(projectId: number, token?: string): Promise<ProjectRole[]> {
    const headers: HeadersInit = {};
    
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await apiClient<RoleBackend[]>(`/project/${projectId}/role`, {
        method: 'GET',
        headers
    });
    return response.map(mapRole);
}
