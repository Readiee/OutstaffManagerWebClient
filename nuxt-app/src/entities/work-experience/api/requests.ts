import { apiClient } from '@shared';
import type { WorkExperience } from '../model/types';
import type { WorkExperienceBackend } from './types';
import { mapWorkExperience } from './mappers';

/**
 * Get employee work experience
 * GET /employee/{employee_id}/work_experience
 */
export async function getEmployeeWorkExperience(employeeId: number): Promise<WorkExperience[]> {
    const response = await apiClient<WorkExperienceBackend[]>(`/employee/${employeeId}/work_experience`, {
        method: 'GET'
    });
    return response.map(mapWorkExperience);
}

/**
 * Get employee work experience by ID
 * GET /employee/{employee_id}/work_experience/{work_experience_id}
 */
export async function getEmployeeWorkExperienceById(employeeId: number, workExperienceId: number): Promise<WorkExperience | null> {
    try {
        const response = await apiClient<WorkExperienceBackend>(`/employee/${employeeId}/work_experience/${workExperienceId}`, {
            method: 'GET'
        });
        return mapWorkExperience(response);
    } catch (e) {
        return null;
    }
}

// Re-export mapper and types for convenience
export { mapWorkExperience };
export type { WorkExperienceBackend };
