import type { Project } from '../model/types';
import type { ProjectStatus } from '@shared';
import type { ProjectBackend } from './types';

export function mapProject(p: ProjectBackend): Project {
    const statusMap: Record<string, ProjectStatus> = {
        'draft': 'Черновик',
        'awaiting': 'Ожидает',
        'approval': 'Согласование',
        'active': 'Активный',
        'completed': 'Завершен',
        'cancelled': 'Отменен'
    };

    return {
        id: p.id,
        title: p.name,
        company: p.client_name,
        companyId: p.client_id,
        description: p.description,
        status: statusMap[p.status] || p.status as ProjectStatus,
        createdAt: p.created_at,
        startDate: p.start_date,
        endDate: p.end_date,
        rolesCount: p.roles_count || 0,
        role: p.role,
    };
}
