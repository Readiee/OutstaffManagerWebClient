import type { SkillLevel } from '@shared';

export type AddSkillRequest = {
    name: string;
    level: SkillLevel;
    description?: string;
};
