import { apiClient } from '@shared';
import { type Skill, type SkillBackend, mapSkill } from '@entities/skill';
import type { AddSkillRequest } from './types';

/**
 * Add skill to role
 * POST /role/:roleId/skill
 */
export async function addSkillToRole(roleId: number, skillData: AddSkillRequest): Promise<Skill> {
    const response = await apiClient<SkillBackend>(`/role/${roleId}/skill`, {
        method: 'POST',
        body: {
            level: skillData.level,
            skill_id: skillData.skill_id,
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
            level: skillData.level,
            skill_id: skillData.skill_id,
            description: skillData.description
        }
    });
    return mapSkill(response);
}
