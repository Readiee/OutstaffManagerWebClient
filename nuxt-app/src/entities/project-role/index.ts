import RoleRow from './ui/RoleRow.vue';
import type { ProjectRole } from './model/types';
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
    getProjectRoles, 
    getEmployeeProjectRoles, 
    getClientProjectRoles,
    mockProjectRoles,
    mockEmployeeRoles,
    mockClientRoles,
};
