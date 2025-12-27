import { apiClient } from '@shared';

/**
 * Delete work experience from employee
 * DELETE /employee/{employeeId}/work_experience/{workExperienceId}
 */
export async function deleteWorkExperienceFromEmployee(employeeId: number, workExperienceId: number): Promise<void> {
    await apiClient<void>(`/employee/${employeeId}/work_experience/${workExperienceId}`, {
        method: 'DELETE'
    });
}
