import type { ProjectRole } from '../model/types';
import type { RoleBackend } from './types';

export function mapRole(r: RoleBackend): ProjectRole {
    return {
        id: r.id,
        title: r.name,
        // Backend doesn't return skills or candidates yet
        skills: [],
        candidatesCount: 0,
    };
}
