import type { SkillLevel } from './types';

export const SKILL_LEVELS = {
    JUNIOR: 'junior',
    MIDDLE: 'middle',
    SENIOR: 'senior',
    ANY: 'any'
} as const satisfies Record<string, SkillLevel>;

export const SKILL_LEVEL_META = {
    [SKILL_LEVELS.JUNIOR]: { severity: 'success', priority: 1 },
    [SKILL_LEVELS.MIDDLE]: { severity: 'warn', priority: 2 },
    [SKILL_LEVELS.SENIOR]: { severity: 'danger', priority: 3 },
    [SKILL_LEVELS.ANY]: { severity: 'secondary', priority: 4 },
} as const;
