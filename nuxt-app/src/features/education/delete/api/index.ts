import { apiClient } from '@shared';

/**
 * Remove education from employee
 * DELETE /employee/{employeeId}/education/{educationId}
 */
export async function deleteEducationFromEmployee(employeeId: number, educationId: number): Promise<void> {
    await apiClient(`/employee/${employeeId}/education/${educationId}`, {
        method: 'DELETE'
    });
}
