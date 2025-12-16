import { apiClient } from '@shared';
import { mapProject } from '@entities/project/api/mappers';
import type { Project } from '@entities/project';
import type { CreateProjectDTO, ProjectBackend } from '@entities/project/api/types';

export async function createDraftProject(companyId: number): Promise<Project> {
    const data: CreateProjectDTO = {
        name: 'Новый проект',
        client_id: companyId,
    };

    const response = await apiClient<ProjectBackend>('/project', {
        method: 'POST',
        body: data
    });
    
    const project = mapProject(response);
    
    return project;
}
