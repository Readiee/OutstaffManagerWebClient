import { apiClient } from '@shared';
import type { Skill } from '@entities/skill';
import type { SkillLevel } from '@shared';

export type AddSkillRequest = {
    name: string;
    level: SkillLevel;
    description?: string;
};

type SkillBackend = {
    id: number;
    name: string;
    level: string;
    description?: string;
};

function mapSkill(s: SkillBackend): Skill {
    return {
        id: s.id,
        name: s.name,
        level: s.level as SkillLevel,
        description: s.description
    };
}

/**
 * Add skill to role
 * POST /role/:roleId/skill
 */
export async function addSkillToRole(roleId: number, skillData: AddSkillRequest): Promise<Skill> {
    const response = await apiClient<SkillBackend>(`/role/${roleId}/skill`, {
        method: 'POST',
        body: {
            name: skillData.name,
            level: skillData.level,
            description: skillData.description
        }
    });
    return mapSkill(response);
}

/**
 * Add skill to employee
 * POST /employee/:employeeId/skill
 */
export async function addSkillToEmployee(employeeId: number, skillData: AddSkillRequest): Promise<Skill> {
    const response = await apiClient<SkillBackend>(`/employee/${employeeId}/skill`, {
        method: 'POST',
        body: {
            name: skillData.name,
            level: skillData.level,
            description: skillData.description
        }
    });
    return mapSkill(response);
}

/**
 * Get available skills list
 * GET /skill
 */
export async function getAvailableSkills(): Promise<{ name: string; id: number }[]> {
    const response = await apiClient<SkillBackend[]>('/skill', {
        method: 'GET'
    });
    return response.map(s => ({ id: s.id, name: s.name }));
}
