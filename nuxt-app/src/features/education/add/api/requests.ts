import { apiClient } from '@shared';
import { type Education, type EducationBackend, mapEducation } from '@entities/education';
import type { AddEducationRequest } from './types';

/**
 * Add education to employee
 * POST /employee/{employeeId}/education
 */
export async function addEducationToEmployee(employeeId: number, educationData: AddEducationRequest): Promise<Education> {
    const response = await apiClient<EducationBackend>(`/employee/${employeeId}/education`, {
        method: 'POST',
        body: educationData
    });
    return mapEducation(response);
}
