import { apiClient } from '@shared';
import { type Certification, type CertificationBackend, mapCertification } from '@entities/certification';
import type { AddCertificationRequest } from './types';

/**
 * Add certification to employee
 * POST /employee/{employeeId}/certification
 */
export async function addCertificationToEmployee(employeeId: number, certificationData: AddCertificationRequest): Promise<Certification> {
    const response = await apiClient<CertificationBackend>(`/employee/${employeeId}/certification`, {
        method: 'POST',
        body: certificationData
    });
    return mapCertification(response);
}
