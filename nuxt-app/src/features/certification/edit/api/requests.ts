import { apiClient } from '@shared';
import { type Certification, type CertificationBackend, mapCertification } from '@entities/certification';
import type { UpdateCertificationRequest } from './types';

/**
 * Update certification for employee
 * PUT /employee/{employeeId}/certification/{certificationId}
 */
export async function updateCertification(
    employeeId: number,
    certificationId: number,
    data: UpdateCertificationRequest
): Promise<Certification> {
    const response = await apiClient<CertificationBackend>(`/employee/${employeeId}/certification/${certificationId}`, {
        method: 'PUT',
        body: data
    });
    return mapCertification(response);
}
