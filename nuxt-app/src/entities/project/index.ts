import ProjectCard from './ui/ProjectCard.vue';
import type { Project } from './model/types';
import { 
    getProjects, 
    getRecentProjects, 
    getProjectById, 
    getProjectsByCompany, 
    getManagerProjects,
    getEmployeeProjects,
    getClientProjects,
    type ProjectQueryParams,
} from './api';

export { 
    ProjectCard, 
    type Project,
    type ProjectQueryParams,
    getProjects, 
    getRecentProjects, 
    getProjectById, 
    getProjectsByCompany, 
    getManagerProjects,
    getEmployeeProjects,
    getClientProjects,
};

// Экспорт mock данных для features (CUD операций)
import { mockProjects } from './lib/mock-db';
export { mockProjects };
