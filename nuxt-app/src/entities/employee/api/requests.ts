
import { apiClient } from '@shared';
import type { Employee } from '../model/types';
import type { EmployeeBackend, GetEmployeesParams } from './types';
import { mapEmployee } from './mappers';

/**
 * Get all employees
 * GET /employee
 */
export async function getEmployees(params: GetEmployeesParams = {}): Promise<Employee[]> {
    const queryParams: Record<string, any> = {};
    
    if (params.skills?.length) {
        queryParams.skills = params.skills;
    }

    const response = await apiClient<EmployeeBackend[]>('account/employee', {
        method: 'GET',
        query: queryParams,
    });
    return response.map(mapEmployee);
}

/**
 * Get employee by ID
 * GET /employee/:id
 */
export async function getEmployeeById(id: number): Promise<Employee | null> {
    try {
        const response = await apiClient<EmployeeBackend>(`account/employee/${id}`, {
            method: 'GET'
        });
        return mapEmployee(response);
    } catch (e) {
        return null;
    }
}
