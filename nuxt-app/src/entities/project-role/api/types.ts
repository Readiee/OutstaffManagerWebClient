import type { SkillBackend } from '@entities/skill/api';
import type { CandidateBackend } from '@entities/candidate';

export type RoleBackend = {
    id: number;
    name: string;
    description?: string;
    skills?: SkillBackend[];
    candidatesCount?: number;
    selectedCandidate?: CandidateBackend;
}

export type CreateRoleDTO = {
    name: string;
}

export type UpdateRoleDTO = Partial<CreateRoleDTO> & { description?: string };
