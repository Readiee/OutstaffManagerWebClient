export type SkillLevel = 'junior' | 'middle' | 'senior';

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
