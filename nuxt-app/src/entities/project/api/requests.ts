import { apiClient } from '@shared';
import type { Project } from '../model/types';
import { mapProject } from './mappers';
import type { ProjectBackend, ProjectQueryParams } from './types';

// Validation error type for submit response
export type ProjectValidationError = {
    field: string;
    message: string;
};

/**
 * Получить все проекты
 * GET /project
 */
export async function getProjects(params?: ProjectQueryParams): Promise<Project[]> {
    const queryParams: any = {};
    // If request is specifically for employee's projects, attempt dedicated endpoint first
    if (params?.employee_id) {
        try {
            const response = await apiClient<ProjectBackend[]>(`/employee/${params.employee_id}/projects`, {
                method: 'GET'
            });
            return response.map(mapProject);
        } catch (e) {
            // fallback to generic endpoint with query param
        }
    }

    if (params) {
        if (params.search) queryParams.search = params.search;
        if (params.status) queryParams.status = params.status;
        if (params.sort) queryParams.sort = params.sort;
        if (params.client_id) queryParams.client_id = params.client_id;
        if (params.employee_id) queryParams.employee_id = params.employee_id;
        if (params.with_draft !== undefined) queryParams.with_draft = params.with_draft;
        
        
        if (params.page) queryParams.page = params.page;
        if (params.limit) queryParams.limit = params.limit;
    }

    const response = await apiClient<ProjectBackend[]>('/project', {
        method: 'GET',
        query: queryParams,
    });

    return response.map(mapProject);
}

/**
 * Получить недавние проекты
 * GET /project?sort=oldest
 */
export async function getRecentProjects(): Promise<Project[]> {
    return getProjects({ sort: 'oldest', limit: 6 });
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

/**
 * Submit project for review
 * POST /project/:id/submit
 * 
 * Status transition depends on user role:
 * - MANAGER: 'draft' -> 'approval' (triggers BPMN validation)
 * - CLIENT: 'approval' -> 'active'
 */
export async function submitProject(id: number): Promise<{ success: boolean; project?: Project; errors?: ProjectValidationError[] }> {
    try {
        const response = await apiClient<ProjectBackend>(`/project/${id}/submit`, {
            method: 'POST'
        });
        return { success: true, project: mapProject(response) };
    } catch (error: any) {
        if (error.response?.status === 400 && error.data) {
            return { success: false, errors: error.data as ProjectValidationError[] };
        }
        throw error;
    }
}

/**
 * Reject project
 * POST /project/:id/reject
 * 
 * Can be called by:
 * - CLIENT: when status is 'approval' (status.isClient && status.isApproval)
 * - Anyone with a valid reviewToken
 */
export async function rejectProject(id: number): Promise<{ success: boolean; project?: Project; errors?: ProjectValidationError[] }> {
    try {
        const response = await apiClient<ProjectBackend>(`/project/${id}/reject`, {
            method: 'POST'
        });
        return { success: true, project: mapProject(response) };
    } catch (error: any) {
        if (error.response?.status === 400 && error.data) {
            return { success: false, errors: error.data as ProjectValidationError[] };
        }
        throw error;
    }
}
