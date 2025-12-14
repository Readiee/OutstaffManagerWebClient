import { apiClient } from '@shared';
import type { ProjectRole, Candidate } from '../model/types';
import { mapRole } from './mappers';
import type { RoleBackend, SkillBackend, CandidateBackend } from './types';

/**
 * Получить роли проекта
 * GET /project/:projectId/role
 */
export async function getProjectRoles(projectId: number): Promise<ProjectRole[]> {
    const response = await apiClient<RoleBackend[]>(`/project/${projectId}/role`, {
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

/**
 * Получить кандидатов на роль
 * GET /role/:roleId/candidate
 * 
 * Response depends on user role:
 * - MANAGER: receives Candidate objects with original_employee_id
 * - CLIENT: receives Candidate objects without original_employee_id (anonymized)
 * - EMPLOYEE: no access
 */
export async function getRoleCandidates(roleId: number): Promise<Candidate[]> {
    const response = await apiClient<CandidateBackend[]>(`/role/${roleId}/candidate`, {
        method: 'GET'
    });
    return response.map(c => ({
        id: c.id,
        name: c.name,
        avatar: c.avatar,
        originalEmployeeId: c.original_employee_id
    }));
}

/**
 * Добавить кандидата на роль
 * POST /role/:roleId/candidate
 */
export async function addRoleCandidate(roleId: number, employeeId: number): Promise<Candidate> {
    const response = await apiClient<CandidateBackend>(`/role/${roleId}/candidate`, {
        method: 'POST',
        body: { employee_id: employeeId }
    });
    return {
        id: response.id,
        name: response.name,
        avatar: response.avatar,
        originalEmployeeId: response.original_employee_id
    };
}

/**
 * Удалить кандидата с роли
 * DELETE /role/:roleId/candidate?employee_id=:employeeId
 */
export async function removeRoleCandidate(roleId: number, employeeId: number): Promise<void> {
    await apiClient(`/role/${roleId}/candidate`, {
        method: 'DELETE',
        query: { employee_id: employeeId }
    });
}

/**
 * Получить навыки роли
 * GET /role/:roleId/skill
 */
export async function getRoleSkills(roleId: number): Promise<SkillBackend[]> {
    const response = await apiClient<SkillBackend[]>(`/role/${roleId}/skill`, {
        method: 'GET'
    });
    return response;
}
