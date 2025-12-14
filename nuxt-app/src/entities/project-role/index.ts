import RoleRow from './ui/RoleRow.vue';
import type { ProjectRole, ProjectRoleSkill, Candidate } from './model/types';
import { 
    getProjectRoles, 
    getEmployeeProjectRoles, 
    getClientProjectRoles,
    getRoleCandidates,
    addRoleCandidate,
    removeRoleCandidate,
    getRoleSkills,
} from './api';

// Export mocks for features (kept for backwards compatibility)
import { mockProjectRoles, mockEmployeeRoles, mockClientRoles } from './lib/mock-db';

export { 
    RoleRow, 
    type ProjectRole,
    type ProjectRoleSkill,
    type Candidate,
    getProjectRoles, 
    getEmployeeProjectRoles, 
    getClientProjectRoles,
    getRoleCandidates,
    addRoleCandidate,
    removeRoleCandidate,
    getRoleSkills,
    mockProjectRoles,
    mockEmployeeRoles,
    mockClientRoles,
};
