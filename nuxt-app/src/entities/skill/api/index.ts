import { apiClient } from '@shared';
import type { Skill } from '../model/types';
import type { SkillLevel } from '@shared';

// API Types
export type SkillBackend = {
    id: number;
    name: string;
    level: string;
    description?: string;
};

// Mapper
function mapSkillLevel(level: string): SkillLevel {
    const levelMap: Record<string, SkillLevel> = {
        'junior': 'junior',
        'middle': 'middle',
        'senior': 'senior',
        'any': 'any'
    };
    return levelMap[level] || 'any';
}

function mapSkill(s: SkillBackend): Skill {
    return {
        id: s.id,
        name: s.name,
        level: mapSkillLevel(s.level),
        description: s.description
    };
}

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

// Keep mockSkills export for backward compatibility during migration
export const mockSkills: Skill[] = [];