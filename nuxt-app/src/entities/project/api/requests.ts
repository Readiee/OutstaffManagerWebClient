import { apiClient } from '@shared';
import type { Project } from '../model/types';
import { mapProject } from './mappers';
import type { ProjectBackend, ProjectQueryParams } from './types';

/**
 * Получить все проекты
 * GET /project
 */
export async function getProjects(params?: ProjectQueryParams): Promise<Project[]> {
    const queryParams: any = {};
    if (params) {
        if (params.search) queryParams.search = params.search;
        if (params.status) queryParams.status = params.status;
        if (params.sort) queryParams.sort = params.sort;
        if (params.client_id) queryParams.client_id = params.client_id;
        if (params.with_draft !== undefined) queryParams.with_draft = params.with_draft;
        
        
        if (params.page) queryParams.page = params.page;
        if (params.limit) queryParams.limit = params.limit;
    }

    const response = await apiClient<ProjectBackend[]>('/project', {
        method: 'GET',
        query: queryParams,
        params: queryParams,
    });

    return response.map(mapProject);
}

/**
 * Получить недавние проекты
 * GET /project?sort=desc
 */
export async function getRecentProjects(): Promise<Project[]> {
    return getProjects({ sort: 'desc', limit: 6 });
}

/**
 * Получить проект по ID
 * GET /project/:id
 */
export async function getProjectById(id: number): Promise<Project | null> {
    try {
        const response = await apiClient<ProjectBackend>(`/project/${id}`, {
            method: 'GET'
        });
        return mapProject(response);
    } catch (e) {
        return null;
    }
}
