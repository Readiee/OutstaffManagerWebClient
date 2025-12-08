// TODO: Заменить на реальный API POST /api/projects при подключении backend

import type { Project } from '@entities/project';
import { mockProjects } from '@entities/project';

export async function createDraftProject(companyId: number, companyName: string): Promise<Project> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // TODO: Заменить на API запрос: api.post('/projects', { companyId, status: 'Черновик' })
    const newProject: Project = {
        id: Date.now(),
        title: 'Новый проект',
        company: companyName,
        companyId,
        description: '',
        status: 'Черновик',
        createdAt: new Date().toLocaleDateString('ru-RU'),
        rolesCount: 0,
    };
    
    // TODO: Убрать манипуляцию с mock при подключении backend
    mockProjects.unshift(newProject);
    
    return newProject;
}
