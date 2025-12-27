import { apiClient } from '@shared';
import type { Skill } from '../model/types';
import type { SkillBackend } from './types';
import { mapSkill } from './mappers';

/**
 * Get all skills
 * GET /skill
 */
export async function getSkills(): Promise<Skill[]> {
    const response = await apiClient<SkillBackend[]>('/skill', {
        method: 'GET'
    });
    return response.map(mapSkill);
}

/**
 * Get skill by ID
 * GET /skill/:id
 */
export async function getSkillById(id: number): Promise<Skill | null> {
    try {
        const response = await apiClient<SkillBackend>(`/skill/${id}`, {
            method: 'GET'
        });
        return mapSkill(response);
    } catch (e) {
        return null;
    }
}

/**
 * Get role skills
 * GET /role/:roleId/skill
 */
export async function getRoleSkills(roleId: number): Promise<Skill[]> {
    const response = await apiClient<SkillBackend[]>(`/role/${roleId}/skill`, {
        method: 'GET'
    });
    return response.map(mapSkill);
}

/**
 * Get employee skills
 * GET /employee/:employeeId/skill
 */
export async function getEmployeeSkills(employeeId: number): Promise<Skill[]> {
    const response = await apiClient<SkillBackend[]>(`/employee/${employeeId}/skill`, {
        method: 'GET'
    });
    return response.map(mapSkill);
}
