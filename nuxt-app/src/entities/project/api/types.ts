export type ProjectQueryParams = {
    search?: string;
    status?: string;
    sort?: 'newest' | 'oldest';
    companyId?: number;
    page?: number;
    limit?: number;
}

export type ProjectResponse = {
    id: number;
    name: string;
    client_id: number;
    description: string;
    status_id: string;
    created_at: string;
    start_date: string;
    end_date: string;
    manager_id: number;
    // TODO: remove this comment when fields appear
    roles_count?: number;
    company_name?: string;
    role?: string;
}

export type CreateProjectDTO = {
    name: string;
    client_id: number;
    manager_id: number;
    description?: string;
    status: string;
    start_date?: string;
    end_date?: string;
}

export type UpdateProjectDTO = Partial<CreateProjectDTO>;
