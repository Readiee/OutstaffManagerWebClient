export type ProjectStatus = 'Черновик' | 'Ожидает' | 'Согласование' | 'Активный' | 'Завершен' | 'Отменен';

export interface Project {
    id: number;
    title: string;
    company: string;
    description: string;
    status: ProjectStatus;
    createdAt?: string;
    role?: string; // For "Employee" view
    rolesCount?: number; // For "Manager" and "Company" view
}
