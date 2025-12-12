export type RoleBackend = {
    id: number;
    name: string;
    description: string;
    project_id: number;
}

export type CreateRoleDTO = {
    name: string;
    description?: string;
    project_id: number;
}

export type UpdateRoleDTO = Partial<CreateRoleDTO> & { project_id: number };
