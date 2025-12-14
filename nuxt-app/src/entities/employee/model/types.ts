import type { SkillLevel } from '@shared';

export type Skill = {
    name: string;
    level: SkillLevel;
    description?: string;
}

export type Employee = {
    id: number;
    name: string;
    avatar?: string;
    projectsCount: number;
    skills?: Skill[];
}
