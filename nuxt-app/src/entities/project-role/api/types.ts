import type { SkillBackend } from '@entities/skill/api';

export type RoleBackend = {
    id: number;
    name: string;
    description?: string;
    skills?: SkillBackend[];
    candidatesCount?: number;
    selectedCandidate?: CandidateBackend;
}

export type CandidateBackend = {
    id: number;
    name: string;
    avatar?: string;
    original_employee_id?: number;
    selection_status?: 'selected' | 'rejected' | 'none';
    skills?: SkillBackend[];
}

export type CreateRoleDTO = {
    name: string;
    description?: string;
    project_id: number;
}

export type UpdateRoleDTO = Partial<CreateRoleDTO> & { project_id: number };
