import type { SkillLevel } from '@shared';

export type Skill = {
    id: number;
    name: string;
    level: SkillLevel;
    description?: string;
    maxLength?: number;
}
