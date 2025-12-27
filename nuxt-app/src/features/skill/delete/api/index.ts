import { apiClient } from '@shared';

/**
 * Remove skill from role
 * DELETE /role/:roleId/skill/:skillId
 */
export async function deleteSkillFromRole(roleId: number, skillId: number): Promise<void> {
    await apiClient(`/role/${roleId}/skill/${skillId}`, {
        method: 'DELETE'
    });
}

/**
 * Remove skill from employee
 * DELETE /employee/:employeeId/skill/:skillId
 */
export async function deleteSkillFromEmployee(employeeId: number, skillId: number): Promise<void> {
    await apiClient(`/employee/${employeeId}/skill/${skillId}`, {
        method: 'DELETE'
    });
}
