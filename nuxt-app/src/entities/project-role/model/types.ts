import type { SkillLevel, SelectionStatus, ResumeStatus } from '@shared';

export type ProjectRoleSkill = {
    name: string;
    level: SkillLevel;
    description?: string;
}

export type Candidate = {
    id: number;
    name: string;
    avatar?: string;
    originalEmployeeId?: number; // Only visible to MANAGER role
}

export type ProjectRole = {
    id: number;
    title: string;
    skills: ProjectRoleSkill[];
    candidatesCount?: number;
    selectedCandidate?: Candidate;
    selectionStatus?: SelectionStatus;
    resumeStatus?: ResumeStatus;
}
