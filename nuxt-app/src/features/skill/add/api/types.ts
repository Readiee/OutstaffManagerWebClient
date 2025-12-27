import type { SkillLevel } from '@shared';

export type AddSkillRequest = {
    skill_id: number;
    level: SkillLevel;
    description?: string;
};
