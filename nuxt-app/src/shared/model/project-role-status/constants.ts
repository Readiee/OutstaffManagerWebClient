import type { SelectionStatus, ResumeStatus } from './types';

export const SELECTION_STATUSES = {
    SELECTED: 'Отобран',
    NOT_SELECTED: 'Не отобран',
    NONE: ''
} as const satisfies Record<string, SelectionStatus>;

export const RESUME_STATUSES = {
    ORIGINAL: 'Оригинальное',
    EDITED: 'Скорректированое'
} as const satisfies Record<string, ResumeStatus>;

