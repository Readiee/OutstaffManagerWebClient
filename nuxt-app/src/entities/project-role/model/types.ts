import type { SkillLevel, SelectionStatus, ResumeStatus } from '@shared';

export type ProjectRoleSkill = {
    name: string;
    level: SkillLevel;
}

export type Candidate = {
    id: number;
    name: string;
    avatar?: string;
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
