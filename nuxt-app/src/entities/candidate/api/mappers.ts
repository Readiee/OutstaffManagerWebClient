import type { Candidate } from '../model/types';
import type { CandidateBackend } from './types';
import type { Skill } from '@entities/skill';
import type { SkillBackend } from '@entities/skill/api';
import type { SelectionStatus, ResumeStatus, SkillLevel } from '@shared';


function mapSkillLevel(level: string): SkillLevel {
    const levelMap: Record<string, SkillLevel> = {
        'junior': 'junior',
        'middle': 'middle',
        'senior': 'senior',
        'any': 'any'
    };
    return levelMap[level] || 'any';
}

function mapSkill(s: SkillBackend): Skill {
    return {
        id: s.id,
        name: s.name,
        level: mapSkillLevel(s.level),
        description: s.description
    };
}

export function mapCandidate(c: CandidateBackend): Candidate {
    return {
        id: c.id,
        name: c.name,
        avatar: c.avatar,
        originalEmployeeId: c.original_employee_id,
        selectionStatus: c.selection_status as SelectionStatus,
        resumeStatus: c.resume_status as ResumeStatus,
        skills: c.skills ? c.skills.map(mapSkill) : undefined,
    };
}
