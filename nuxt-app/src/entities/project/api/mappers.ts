import type { Project } from '../model/types';
import type { ProjectStatus } from '@shared';
import type { ProjectResponse } from './types';

export function mapProject(p: ProjectResponse): Project {
    const statusMap: Record<string, ProjectStatus> = {
        'draft': 'Черновик',
        'awaiting': 'Ожидает',
        'approval': 'Согласование',
        'active': 'Активный',
        'completed': 'Завершен',
        'cancelled': 'Отменен',
        // Fallbacks
        'Черновик': 'Черновик',
        'Ожидает': 'Ожидает',
        'Согласование': 'Согласование',
        'Активный': 'Активный',
        'Завершен': 'Завершен',
        'Отменен': 'Отменен'
    };

    return {
        id: p.id,
        title: p.name,
        company: p.company_name || `Company #${p.client_id}`, // TODO: remove fallback when we can fetch company details
        companyId: p.client_id,
        description: p.description,
        status: statusMap[p.status_id] || p.status_id as ProjectStatus,
        createdAt: p.created_at,
        startDate: p.start_date,
        endDate: p.end_date,
        rolesCount: p.roles_count || 0,
        role: p.role,
    };
}
