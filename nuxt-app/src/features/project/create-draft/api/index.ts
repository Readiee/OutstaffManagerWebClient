import { apiClient } from '@shared';
import { mapProject } from '@entities/project/api/mappers';
import type { Project } from '@entities/project';
import type { CreateProjectDTO, ProjectResponse } from '@entities/project/api/types';

export async function createDraftProject(companyId: number, companyName: string, managerId: number): Promise<Project> {
    const data: CreateProjectDTO = {
        name: 'Новый проект',
        client_id: companyId,
        manager_id: managerId,
        description: '',
        status: 'draft', 
        start_date: new Date().toISOString(),
        end_date: new Date().toISOString(),
    };

    const response = await apiClient<ProjectResponse>('/project', {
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
