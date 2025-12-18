import { apiClient } from '@shared';

/**
 * Select candidate for role
 * POST /role/{role_id}/candidate/{candidate_id}/submit
 */

export async function selectCandidateForRole(roleId: number, employeeId: number): Promise<void> {
    await apiClient(`/role/${roleId}/candidate/${employeeId}/submit`, {
        method: 'POST'
    });
}