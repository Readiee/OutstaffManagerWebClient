// TODO: Заменить на реальные API-вызовы при подключении backend

import type { Project } from '../model/types';
import { mockProjects } from '../lib/mock-db';

/**
 * Параметры фильтрации/сортировки для API
 * TODO: Передавать эти параметры на backend при реальной интеграции
 */
export interface ProjectQueryParams {
    search?: string;
    status?: string;
    sort?: 'newest' | 'oldest';
    companyId?: number;
    page?: number;
    limit?: number;
}

/**
 * Получить все проекты
 * TODO: GET /api/projects с параметрами фильтрации
 */
export async function getProjects(params?: ProjectQueryParams): Promise<Project[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // TODO: Заменить на API запрос: api.get('/projects', { params })
    let result = [...mockProjects];
    
    // Фильтрация (TODO: будет на стороне backend)
    if (params?.search) {
        const query = params.search.toLowerCase();
        result = result.filter(p => 
            p.title.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query)
        );
    }
    if (params?.status) {
        result = result.filter(p => p.status === params.status);
    }
    if (params?.companyId) {
        result = result.filter(p => p.companyId === params.companyId);
    }
    
    // Сортировка (TODO: будет на стороне backend)
    if (params?.sort === 'oldest') {
        result.reverse();
    }
    
    return result;
}

/**
 * Получить недавние проекты
 * TODO: GET /api/projects?recent=true&limit=6
 */
export async function getRecentProjects(): Promise<Project[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockProjects.slice(0, 6);
}

/**
 * Получить проект по ID
 * TODO: GET /api/projects/:id
 */
export async function getProjectById(id: number): Promise<Project | null> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockProjects.find(project => project.id === id) || null;
}

/**
 * Получить проекты компании
 * TODO: GET /api/companies/:companyId/projects
 */
export async function getProjectsByCompany(companyId: number, params?: ProjectQueryParams): Promise<Project[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // TODO: Заменить на API запрос
    let result = mockProjects.filter(p => p.companyId === companyId);
    
    if (params?.search) {
        const query = params.search.toLowerCase();
        result = result.filter(p => 
            p.title.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query)
        );
    }
    if (params?.status) {
        result = result.filter(p => p.status === params.status);
    }
    if (params?.sort === 'oldest') {
        result.reverse();
    }
    
    return result;
}

/**
 * Получить проекты менеджера
 * TODO: GET /api/manager/projects
 */
export async function getManagerProjects(params?: ProjectQueryParams): Promise<Project[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    // TODO: Заменить на API запрос с авторизацией менеджера
    return getProjects(params);
}

/**
 * Получить проекты сотрудника
 * TODO: GET /api/employee/projects
 */
export async function getEmployeeProjects(params?: ProjectQueryParams): Promise<Project[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    // TODO: Заменить на API запрос, вернёт только проекты где сотрудник назначен
    return mockProjects.filter(p => p.role !== undefined);
}

/**
 * Получить проекты клиента/компании
 * TODO: GET /api/client/projects
 */
export async function getClientProjects(params?: ProjectQueryParams): Promise<Project[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    // TODO: Заменить на API запрос, вернёт проекты текущей компании
    return mockProjects.slice(0, 5);
}
