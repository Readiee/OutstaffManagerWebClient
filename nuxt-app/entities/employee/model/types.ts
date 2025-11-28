import type { SkillLevel } from '@shared';

export interface Skill {
    name: string;
    level: SkillLevel;
}

export interface Employee {
    id: number;
    name: string;
    avatar?: string;
    projectsCount: number;
    skills?: Skill[];
}
