export type RoleBackend = {
    id: number;
    name: string;
    description: string;
    project_id: number;
}

export type SkillBackend = {
    id: number;
    name: string;
    level: string;
    description?: string;
}

export type CandidateBackend = {
    id: number;
    name: string;
    avatar?: string;
    original_employee_id?: number;
    skills?: SkillBackend[];
}

export type CreateRoleDTO = {
    name: string;
    description?: string;
    project_id: number;
}

export type UpdateRoleDTO = Partial<CreateRoleDTO> & { project_id: number };
