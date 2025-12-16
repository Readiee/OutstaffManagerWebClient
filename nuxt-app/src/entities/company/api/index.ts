import { apiClient } from '@shared';
import type { Company } from '../model/types';

// API Types
export type ClientBackend = {
    account_id: number;
    name: string;
    avatar?: string;
    description?: string;
    status?: string;
    registrationDate?: string;
};

// Mapper
function mapClient(c: ClientBackend): Company {
    return {
        id: c.account_id,
        name: c.name,
        avatar: c.avatar,
        description: c.description,
        status: c.status,
        registrationDate: c.registrationDate,
        // projectsCount will be calculated from projects API
        projectsCount: 0,
    };
}

/**
 * Get all clients
 * GET /client
 */
export async function getCompanies(): Promise<Company[]> {
    const response = await apiClient<ClientBackend[]>('/client', {
        method: 'GET'
    });
    return response.map(mapClient);
}

/**
 * Get client by ID
 * GET /client/:id
 */
export async function getCompanyById(id: number): Promise<Company | null> {
    try {
        const response = await apiClient<ClientBackend>(`/client/${id}`, {
            method: 'GET'
        });
        return mapClient(response);
    } catch (e) {
        return null;
    }
}

/**
 * Get companies with active projects
 * @returns Promise with array of companies that have active projects
 */
export async function getCompaniesWithActiveProjects(): Promise<Company[]> {
    const companies = await getCompanies();
    return companies.filter(company => (company.activeProjectsCount || 0) > 0);
}
