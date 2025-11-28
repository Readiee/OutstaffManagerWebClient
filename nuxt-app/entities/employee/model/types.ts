import type { SkillLevel } from '@shared';

export interface Skill {
    name: string;
    level: SkillLevel;
}

export type SelectionStatus = 'selected' | 'rejected' | 'none';
export type ResumeStatus = 'original' | 'modified';

export interface Employee {
    id: number;
    name: string;
    avatar?: string;
    projectsCount: number;
    skills?: Skill[];
}
