import type { SelectionStatus, ResumeStatus } from '@shared';
import type { Skill } from '@entities/skill';

export type Candidate = {
    id: number;
    name: string;
    avatar?: string;
    originalEmployeeId?: number; // Only visible to MANAGER role
    selectionStatus?: SelectionStatus;
    resumeStatus?: ResumeStatus; 
    skills?: Skill[];
}

export type ProjectRole = {
    id: number;
    name: string;
    description: string;
    skills: Skill[];
    candidatesCount?: number;
    selectedCandidate?: Candidate;
}

