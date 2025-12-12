import ProjectCard from './ui/ProjectCard.vue';
import type { Project } from './model/types';
import { 
    getProjects, 
    getRecentProjects, 
    getProjectById, 
    type ProjectQueryParams,
} from './api';

export { 
    ProjectCard, 
    type Project,
    type ProjectQueryParams,
    getProjects, 
    getRecentProjects, 
    getProjectById, 
};

// Экспорт mock данных для features (CUD операций)
import { mockProjects } from './lib/mock-db';
export { mockProjects };
