import type { Skill } from '@entities/skill';
import type { Candidate } from '@entities/candidate';

export type ProjectRole = {
    id: number;
    name: string;
    description: string;
    skills: Skill[];
    candidatesCount?: number;
    selectedCandidate?: Candidate;
}
