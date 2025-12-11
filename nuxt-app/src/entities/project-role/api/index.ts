// TODO: Заменить на реальные API-вызовы при подключении backend

import type { ProjectRole } from '../model/types';
import { mockProjectRoles, mockEmployeeRoles, mockClientRoles } from '../lib/mock-db';

/**
 * Получить роли проекта (для менеджера)
 * TODO: GET /api/projects/:projectId/roles
 */
export async function getProjectRoles(projectId: number): Promise<ProjectRole[]> {
    await new Promise(resolve => setTimeout(resolve, 200));
    // TODO: Заменить на API запрос
    return [...mockProjectRoles];
}

/**
 * Получить роли проекта (для сотрудника - только его роли)
 * TODO: GET /api/employee/projects/:projectId/roles
 */
export async function getEmployeeProjectRoles(projectId: number): Promise<ProjectRole[]> {
    await new Promise(resolve => setTimeout(resolve, 200));
    // TODO: Заменить на API запрос
    return [...mockEmployeeRoles];
}

/**
 * Получить роли проекта (для клиента - с информацией о выбранных кандидатах)
 * TODO: GET /api/client/projects/:projectId/roles
 */
export async function getClientProjectRoles(projectId: number): Promise<ProjectRole[]> {
    await new Promise(resolve => setTimeout(resolve, 200));
    // TODO: Заменить на API запрос
    return [...mockClientRoles];
}
