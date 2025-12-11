// TODO: Заменить на реальный API PATCH /api/projects/:id при подключении backend

import type { Project } from '@entities/project';
import { mockProjects } from '@entities/project';

export async function updateProject(id: number, data: Partial<Project>): Promise<Project | null> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // TODO: Заменить на API запрос: api.patch('/projects/' + id, data)
    const project = mockProjects.find(p => p.id === id);
    if (project) {
        Object.assign(project, data);
        return project;
    }
    return null;
}
