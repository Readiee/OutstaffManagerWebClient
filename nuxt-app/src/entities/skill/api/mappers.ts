import type { SkillLevel } from '@shared';
import type { Skill } from '../model/types';
import type { SkillBackend } from './types';

export function mapSkillLevel(level: string): SkillLevel {
    const levelMap: Record<string, SkillLevel> = {
        'junior': 'junior',
        'middle': 'middle',
        'senior': 'senior',
        'any': 'any'
    };
    return levelMap[level] || 'any';
}

export function mapSkill(s: SkillBackend): Skill {
    return {
        id: s.id,
        name: s.name,
        level: mapSkillLevel(s.level),
        description: s.description
    };
}
