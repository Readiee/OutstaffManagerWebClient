import { apiClient } from '@shared';
import { type Education, type EducationBackend, mapEducation } from '@entities/education';
import type { UpdateEducationRequest } from './types';

/**
 * Update education for employee
 * PUT /employee/{employeeId}/education/{educationId}
 */
export async function updateEducation(
    employeeId: number,
    educationId: number,
    data: UpdateEducationRequest
): Promise<Education> {
    const response = await apiClient<EducationBackend>(`/employee/${employeeId}/education/${educationId}`, {
        method: 'PUT',
        body: data
    });
    return mapEducation(response);
}
