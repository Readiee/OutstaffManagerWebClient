import { apiClient } from '@shared';
import type { Candidate } from '@entities/project-role';

type CandidateBackend = {
    id: number;
    name: string;
    avatar?: string;
    original_employee_id?: number;
};

/**
 * Add candidate to role
 * POST /role/:roleId/candidate
 */
export async function addCandidateToRole(roleId: number, employeeId: number): Promise<Candidate> {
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
 * Remove candidate from role
 * DELETE /role/:roleId/candidate?employee_id=:employeeId
 */
export async function removeCandidateFromRole(roleId: number, employeeId: number): Promise<void> {
    await apiClient(`/role/${roleId}/candidate`, {
        method: 'DELETE',
        query: { employee_id: employeeId }
    });
}
