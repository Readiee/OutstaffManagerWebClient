import { apiClient } from '@shared';
import type { Education } from '../model/types';
import type { EducationBackend } from './types';
import { mapEducation } from './mappers';

/**
 * Get employee education
 * GET /employee/{employee_id}/education
 */
export async function getEmployeeEducation(employeeId: number): Promise<Education[]> {
    const response = await apiClient<EducationBackend[]>(`/employee/${employeeId}/education`, {
        method: 'GET'
    });
    return response.map(mapEducation);
}

/**
 * Get employee education by ID
 * GET /employee/{employee_id}/education/{education_id}
 */
export async function getEmployeeEducationById(employeeId: number, educationId: number): Promise<Education | null> {
    try {
        const response = await apiClient<EducationBackend>(`/employee/${employeeId}/education/${educationId}`, {
            method: 'GET'
        });
        return mapEducation(response);
    } catch (e) {
        return null;
    }
}

// Re-export mapper and types for convenience
export { mapEducation };
export type { EducationBackend };
