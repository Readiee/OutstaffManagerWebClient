import { apiClient } from '@shared';
import type { Project } from '../model/types';
import { mapProject } from './mappers';
import type { ProjectResponse, ProjectQueryParams } from './types';

/**
 * Получить все проекты
 * GET /project
 */
export async function getProjects(params?: ProjectQueryParams): Promise<Project[]> {
    const response = await apiClient<ProjectResponse[]>('/project', {
        method: 'GET',
        params: {
            ...params,
        }
    });

    return response.map(mapProject);
}

/**
 * Получить недавние проекты
 * GET /project?sort=newest&limit=6
 */
export async function getRecentProjects(): Promise<Project[]> {
    // If backend supports limit/sort
    return getProjects({ sort: 'newest', limit: 6 });
}

/**
 * Получить проект по ID
 * GET /project/:id
 */
export async function getProjectById(id: number): Promise<Project | null> {
    try {
        const response = await apiClient<ProjectResponse>(`/project/${id}`, {
            method: 'GET'
        });
        return mapProject(response);
    } catch (e) {
        return null;
    }
}

/**
 * Получить проекты компании
 * GET /project?companyId=...
 */
export async function getProjectsByCompany(companyId: number, params?: ProjectQueryParams): Promise<Project[]> {
    return getProjects({ ...params, companyId });
}

/**
 * Получить проекты менеджера
 * GET /project (manager sees their projects by default usually)
 */
export async function getManagerProjects(params?: ProjectQueryParams): Promise<Project[]> {
    return getProjects(params);
}

/**
 * Получить проекты сотрудника
 * GET /project
 */
export async function getEmployeeProjects(params?: ProjectQueryParams): Promise<Project[]> {
    return getProjects(params);
}

/**
 * Получить проекты клиента/компании
 * GET /project
 */
export async function getClientProjects(params?: ProjectQueryParams): Promise<Project[]> {
    return getProjects(params);
}

