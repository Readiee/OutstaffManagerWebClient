import type { SelectionStatus, ResumeStatus } from './types';

export const SELECTION_STATUSES = {
    SELECTED: 'selected',
    REJECTED: 'rejected',
    NONE: 'none'
} as const satisfies Record<string, SelectionStatus>;

export const RESUME_STATUSES = {
    ORIGINAL: 'original',
    MODIFIED: 'modified'
} as const satisfies Record<string, ResumeStatus>;
