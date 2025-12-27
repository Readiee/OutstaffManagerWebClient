import { apiClient } from '@shared';

/**
 * Remove certification from employee
 * DELETE /employee/{employeeId}/certification/{certificationId}
 */
export async function deleteCertificationFromEmployee(employeeId: number, certificationId: number): Promise<void> {
    await apiClient(`/employee/${employeeId}/certification/${certificationId}`, {
        method: 'DELETE'
    });
}
