
import { apiClient } from '@shared';
import type { Company } from '../model/types';
import type { ClientBackend } from './types';
import { mapClient } from './mappers';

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
