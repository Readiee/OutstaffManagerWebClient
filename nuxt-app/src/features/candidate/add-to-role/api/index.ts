import { apiClient } from '@shared';
import { mapCandidate, type Candidate, type CandidateBackend } from '@entities/candidate';

/**
 * Add candidate to role
 * POST /role/:roleId/candidate/:employeeId
 */
export async function addCandidateToRole(roleId: number, employeeId: number): Promise<Candidate> {
    const response = await apiClient<CandidateBackend>(`/role/${roleId}/candidate/${employeeId}`, {
        method: 'POST',
    });
    return mapCandidate(response);
}