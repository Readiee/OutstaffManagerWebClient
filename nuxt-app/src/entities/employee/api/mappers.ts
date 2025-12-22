
import type { Employee } from '../model/types';
import type { SkillLevel } from '@shared';
import type { EmployeeBackend } from './types';

export function mapSkillLevel(level: string): SkillLevel {
    const levelMap: Record<string, SkillLevel> = {
        'junior': 'junior',
        'middle': 'middle',
        'senior': 'senior',
        'any': 'any'
    };
    return levelMap[level] || 'junior';
}

export function mapEmployee(e: EmployeeBackend): Employee {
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
