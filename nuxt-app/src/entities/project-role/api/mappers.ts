import type { ProjectRole } from '../model/types';
import type { RoleResponse } from './types';

export function mapRole(r: RoleResponse): ProjectRole {
    return {
        id: r.id,
        title: r.name,
        // Backend doesn't return skills or candidates yet
        skills: [],
        candidatesCount: 0,
    };
}
