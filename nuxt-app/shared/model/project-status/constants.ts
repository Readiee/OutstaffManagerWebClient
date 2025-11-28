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
    [PROJECT_STATUSES.DRAFT]: { severity: 'secondary' },
    [PROJECT_STATUSES.AWAITING]: { severity: 'warn' },
    [PROJECT_STATUSES.APPROVAL]: { severity: 'info' },
    [PROJECT_STATUSES.ACTIVE]: { severity: 'success' },
    [PROJECT_STATUSES.COMPLETED]: { severity: 'contrast' },
    [PROJECT_STATUSES.CANCELLED]: { severity: 'danger' },
} as const;
