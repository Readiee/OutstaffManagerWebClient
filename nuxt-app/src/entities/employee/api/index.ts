import { apiClient } from '@shared';
import type { Employee } from '../model/types';
import type { SkillLevel } from '@shared';

// API Types
export type SkillBackend = {
    id: number;
    name: string;
    level: string;
    description?: string;
};

export type EmployeeBackend = {
    id: number;
    name: string;
    avatar?: string;
    skills?: SkillBackend[];
};

// Mapper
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
        projectsCount: 0, // Will be calculated from projects API if needed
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
export async function getEmployees(): Promise<Employee[]> {
    const response = await apiClient<EmployeeBackend[]>('/employee', {
        method: 'GET'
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

/**
 * Get employee skills
 * GET /employee/:id/skill
 */
export async function getEmployeeSkills(employeeId: number): Promise<SkillBackend[]> {
    const response = await apiClient<SkillBackend[]>(`/employee/${employeeId}/skill`, {
        method: 'GET'
    });
    return response;
}