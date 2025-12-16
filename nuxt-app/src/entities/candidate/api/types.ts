import type { SkillBackend } from '@entities/skill/api';
import type { SelectionStatus, ResumeStatus } from '@shared';

export type CandidateBackend = {
    id: number;
    name: string;
    avatar?: string;
    original_employee_id?: number;
    selection_status?: SelectionStatus;
    resume_status?: ResumeStatus;
    skills?: SkillBackend[];
}
