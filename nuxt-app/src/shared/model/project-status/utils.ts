import type { ProjectStatus } from './types';
import { PROJECT_STATUS_META } from './constants';

export const getProjectStatusSeverity = (status: ProjectStatus) => {
    return PROJECT_STATUS_META[status]?.severity ?? 'secondary';
};
