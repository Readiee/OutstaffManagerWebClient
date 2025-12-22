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

export type GetEmployeesParams = {
    skills?: {
        id: number;
        level: string;
    }[];
}