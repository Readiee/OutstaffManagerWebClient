import ProjectCard from './ui/ProjectCard.vue';
import type { Project } from './model/types';
import { 
    getProjects, 
    getRecentProjects, 
    getProjectById, 
    submitProject,
    type ProjectQueryParams,
    type ProjectValidationError,
} from './api';

export { 
    ProjectCard, 
    type Project,
    type ProjectQueryParams,
    type ProjectValidationError,
    getProjects, 
    getRecentProjects, 
    getProjectById, 
    submitProject,
};

// Экспорт mock данных для features (CUD операций)
import { mockProjects } from './lib/mock-db';
export { mockProjects };
