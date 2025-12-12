import { apiClient } from '@shared';
import { mapProject } from '@entities/project/api/mappers';
import type { Project } from '@entities/project';
import type { CreateProjectDTO, ProjectBackend } from '@entities/project/api/types';

export async function createDraftProject(companyId: number, companyName: string, managerId: number): Promise<Project> {
    const data: CreateProjectDTO = {
        name: 'Новый проект',
        client_id: companyId,
        manager_id: managerId,
        description: 'Короткое описание проекта',
        status: 'draft', 
        start_date: new Date().toISOString().split('T')[0],
        end_date: new Date().toISOString().split('T')[0],
    };

    const response = await apiClient<ProjectBackend>('/project', {
        method: 'POST',
        body: data
    });
    
    const newProject = mapProject(response);
    
    // TODO: take company name from backend when it is available
    if (!newProject.company) {
        newProject.company = companyName;
    }
    
    return newProject;
}
