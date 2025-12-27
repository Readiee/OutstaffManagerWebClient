import type { ProjectRole } from '../model/types';
import type { RoleBackend } from './types';
import type { Skill } from '@entities/skill';
import type { SkillBackend } from '@entities/skill/api';
import type { Candidate, CandidateBackend } from '@entities/candidate';
import type { SkillLevel } from '@shared';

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

function mapCandidateForRole(c: CandidateBackend): Candidate {
    return {
        id: c.id,
        name: c.name,
        avatar: c.avatar,
        originalEmployeeId: c.original_employee_id,
        selectionStatus: c.selection_status,
        skills: c.skills ? c.skills.map(mapSkill) : undefined,
    };
}

export function mapRole(r: RoleBackend): ProjectRole {
    return {
        id: r.id,
        name: r.name,
        description: r.description || '',
        skills: r.skills ? r.skills.map(mapSkill) : [],
        candidatesCount: r.candidates_count,
        selectedCandidate: r.selected_candidate ? mapCandidateForRole(r.selected_candidate) : undefined,
    };
}
