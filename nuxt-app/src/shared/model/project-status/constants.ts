import type { ProjectStatus } from './types';

export const PROJECT_STATUSES = {
    DRAFT: 'Черновик',
    AWAITING: 'Ожидает',
    APPROVAL: 'Согласование',
    ACTIVE: 'Активный',
    COMPLETED: 'Завершен',
    CANCELLED: 'Отменен'
} as const satisfies Record<string, ProjectStatus>;

export const PROJECT_STATUS_META = {
    [PROJECT_STATUSES.DRAFT]: { severity: 'secondary', code: 'draft' },
    [PROJECT_STATUSES.AWAITING]: { severity: 'warn', code: 'awaiting' },
    [PROJECT_STATUSES.APPROVAL]: { severity: 'info', code: 'approval' },
    [PROJECT_STATUSES.ACTIVE]: { severity: 'success', code: 'active' },
    [PROJECT_STATUSES.COMPLETED]: { severity: 'contrast', code: 'completed' },
    [PROJECT_STATUSES.CANCELLED]: { severity: 'danger', code: 'cancelled' },
} as const;