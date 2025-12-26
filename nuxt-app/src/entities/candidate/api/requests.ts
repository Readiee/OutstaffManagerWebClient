import { apiClient } from '@shared';
import type { Candidate } from '../model/types';
import type { CandidateBackend } from './types';
import { mapCandidate } from './mappers';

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
    return response.map(mapCandidate);
}

export async function getCandidateById(roleId: number, candidateId: number): Promise<Candidate | null> {
    try {
        const response = await apiClient<CandidateBackend>(`/role/${roleId}/candidate/${candidateId}`, {
            method: 'GET'
        });
        return mapCandidate(response);
    } catch {
        return null;
    }
}


