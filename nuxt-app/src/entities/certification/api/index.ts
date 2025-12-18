// TODO: Заменить на реальные API-вызовы при подключении backend

import type { Certification } from '../model/types';
import { 
    getEmployeeCertifications, 
    getEmployeeCertificationById,
    mapCertification,
    type CertificationBackend 
} from './requests';

// Mock data for development - matches backend structure
const mockCertifications: CertificationBackend[] = [
    {
        id: 1,
        name: 'AWS Certified Solutions Architect - Associate',
        issuer: 'Amazon Web Services',
        date: '2023',
        link: 'https://aws.amazon.com/certification/certified-solutions-architect-associate/'
    },
    {
        id: 2,
        name: 'Google Cloud Professional Cloud Architect',
        issuer: 'Google Cloud',
        date: '2022',
        link: 'https://cloud.google.com/certification/cloud-architect'
    },
    {
        id: 3,
        name: 'Microsoft Certified: Azure Developer Associate',
        issuer: 'Microsoft',
        date: '2021',
        link: 'https://docs.microsoft.com/en-us/credentials/certifications/azure-developer/'
    },
    {
        id: 4,
        name: 'Certified Kubernetes Administrator',
        issuer: 'CNCF',
        date: '2022',
        link: 'https://www.cncf.io/certification/cka/'
    }
];

/**
 * Получить сертификаты пользователя
 * TODO: Replace with getEmployeeCertifications(userId) when backend is ready
 */
export async function getCertifications(userId: number): Promise<Certification[]> {
    await new Promise(resolve => setTimeout(resolve, 200));
    // TODO: Заменить на API запрос: getEmployeeCertifications(userId)
    return mockCertifications.map(mapCertification);
}

/**
 * Получить сертификат пользователя по ID
 * TODO: Replace with getEmployeeCertificationById(userId, id) when backend is ready
 */
export async function getCertificationById(userId: number, id: number): Promise<Certification | null> {
    await new Promise(resolve => setTimeout(resolve, 200));
    // TODO: Заменить на API запрос: getEmployeeCertificationById(userId, id)
    const cert = mockCertifications.find(c => c.id === id);
    return cert ? mapCertification(cert) : null;
}

// Export the real API functions for future use
export { 
    getEmployeeCertifications,
    getEmployeeCertificationById,
    mapCertification,
    type CertificationBackend 
};

export { mockCertifications };
