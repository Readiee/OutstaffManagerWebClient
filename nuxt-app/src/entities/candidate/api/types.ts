import type { SkillBackend } from '@entities/skill/api';

export type CandidateBackend = {
    id: number;
    name: string;
    avatar?: string;
    original_employee_id?: number;
    selection_status?: 'selected' | 'rejected' | 'none';
    resume_status?: 'original' | 'modified';
    skills?: SkillBackend[];
}
