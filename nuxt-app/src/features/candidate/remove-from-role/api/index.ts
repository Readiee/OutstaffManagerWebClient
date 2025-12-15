import { apiClient } from '@shared';

/**
 * Remove candidate from role
 * DELETE /role/:roleId/candidate/:employeeId
 */
export async function removeCandidateFromRole(roleId: number, employeeId: number): Promise<void> {
    await apiClient(`/role/${roleId}/candidate/${employeeId}`, {
        method: 'DELETE'
    });
}