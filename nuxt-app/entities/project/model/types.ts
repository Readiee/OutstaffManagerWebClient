// Единый источник типов для Project
// TODO: При подключении backend заменить на типы из API схемы

import type { ProjectStatus } from '@shared';

export interface Project {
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
