export type RoleResponse = {
    id: number;
    name: string;
    description: string;
    project_id: number;
}

export type CreateRoleDTO = {
    name: string;
    description?: string;
}

export type UpdateRoleDTO = Partial<CreateRoleDTO>;
