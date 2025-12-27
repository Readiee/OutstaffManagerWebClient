import type { SkillLevel } from './types';
import { SKILL_LEVEL_META } from './constants';

export const getSkillLevelSeverity = (level: SkillLevel) => {
    return SKILL_LEVEL_META[level]?.severity ?? 'info';
};

export const getSkillLevelPriority = (level: SkillLevel) => {
    return SKILL_LEVEL_META[level]?.priority ?? 0;
};

export const getSkillLevelLabel = (level: SkillLevel): string => {
    const labels = {
        junior: 'Junior',
        middle: 'Middle', 
        senior: 'Senior',
        any: 'Any'
    };
    return labels[level] || level;
};
