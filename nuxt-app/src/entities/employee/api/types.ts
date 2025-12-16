export type SkillBackend = {
    id: number;
    name: string;
    level: string;
    description?: string;
};

export type EmployeeBackend = {
    id: number;
    name: string;
    avatar?: string;
    skills?: SkillBackend[];
};