import type { Employee } from './model/types';
import EmployeeRow from './ui/EmployeeRow.vue';
import { 
    getEmployees,
    getEmployeeById,
    getEmployeeSkills,
    type SkillBackend
} from './api';

export { 
    type Employee, 
    EmployeeRow, 
    getEmployees, 
    getEmployeeById, 
    getEmployeeSkills, 
    type SkillBackend 
};

