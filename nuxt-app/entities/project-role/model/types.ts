import type { SkillLevel, SelectionStatus, ResumeStatus } from '@shared';

export interface ProjectRoleSkill {
    name: string;
    level: SkillLevel;
}

export interface Candidate {
    id: number;
    name: string;
    avatar?: string;
}

export interface ProjectRole {
    id: number;
    title: string;
    skills: ProjectRoleSkill[];
    candidatesCount?: number;
    selectedCandidate?: Candidate;
    selectionStatus?: SelectionStatus;
    resumeStatus?: ResumeStatus;
}
