import RoleRow from './ui/RoleRow.vue';
import type { ProjectRole, ProjectRoleSkill } from './model/types';
import { 
    getProjectRoles, 
    getEmployeeProjectRoles, 
    getClientProjectRoles,
} from './api';

// Export mocks for features
import { mockProjectRoles, mockEmployeeRoles, mockClientRoles } from './lib/mock-db';

export { 
    RoleRow, 
    type ProjectRole,
    type ProjectRoleSkill,
    getProjectRoles, 
    getEmployeeProjectRoles, 
    getClientProjectRoles,
    mockProjectRoles,
    mockEmployeeRoles,
    mockClientRoles,
};
