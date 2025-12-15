import { apiClient } from '@shared';
import type { Employee } from '../model/types';
import type { SkillLevel } from '@shared';
import type { EmployeeBackend } from './types';

function mapSkillLevel(level: string): SkillLevel {
    const levelMap: Record<string, SkillLevel> = {
        'junior': 'junior',
        'middle': 'middle',
        'senior': 'senior',
        'any': 'any'
    };
    return levelMap[level] || 'junior';
}

function mapEmployee(e: EmployeeBackend): Employee {
    return {
        id: e.id,
        name: e.name,
        avatar: e.avatar,
        projectsCount: 0, // TODO: API: not supported now
        skills: e.skills?.map(s => ({
            name: s.name,
            level: mapSkillLevel(s.level)
        }))
    };
}

/**
 * Get all employees
 * GET /employee
 */
export type GetEmployeesParams = {
    skills?: {
        id: number;
        level: string;
    }[];
}

export async function getEmployees(params: GetEmployeesParams = {}): Promise<Employee[]> {
    const queryParams: Record<string, any> = {};
    
    if (params.skills?.length) {
        queryParams.skills = params.skills;
    }

    const response = await apiClient<EmployeeBackend[]>('/employee', {
        method: 'GET',
        query: queryParams,
        params: queryParams // TODO: API: remove after backend check
    });
    return response.map(mapEmployee);
}

/**
 * Get employee by ID
 * GET /employee/:id
 */
export async function getEmployeeById(id: number): Promise<Employee | null> {
    try {
        const response = await apiClient<EmployeeBackend>(`/employee/${id}`, {
            method: 'GET'
        });
        return mapEmployee(response);
    } catch (e) {
        return null;
    }
}