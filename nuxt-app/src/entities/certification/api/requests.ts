import { apiClient } from '@shared';
import type { Certification } from '../model/types';
import type { CertificationBackend } from './types';
import { mapCertification } from './mappers';

/**
 * Get employee certifications
 * GET /employee/{employee_id}/certification
 */
export async function getEmployeeCertifications(employeeId: number): Promise<Certification[]> {
    const response = await apiClient<CertificationBackend[]>(`/employee/${employeeId}/certification`, {
        method: 'GET'
    });
    return response.map(mapCertification);
}

/**
 * Get employee certification by ID
 * GET /employee/{employee_id}/certification/{certification_id}
 */
export async function getEmployeeCertificationById(employeeId: number, certificationId: number): Promise<Certification | null> {
    try {
        const response = await apiClient<CertificationBackend>(`/employee/${employeeId}/certification/${certificationId}`, {
            method: 'GET'
        });
        return mapCertification(response);
    } catch (e) {
        return null;
    }
}

// Re-export mapper and types for convenience
export { mapCertification };
export type { CertificationBackend };
