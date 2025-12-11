import type { ProjectStatus } from '@shared';

export type Project = {
    id: number;
    title: string;
    company?: string;
    companyId?: number;
    description: string;
    status: ProjectStatus;
    createdAt?: string;
    startDate?: string;
    endDate?: string;
    role?: string; // For "Employee" view
    rolesCount?: number; // For "Manager" and "Company" view
}
