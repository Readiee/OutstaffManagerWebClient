// TODO: Заменить на реальные API-вызовы при подключении backend

import type { Certification } from '../model/types';

// Mock data for development
const mockCertifications: Certification[] = [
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
 * TODO: GET /api/users/:userId/certifications
 */
export async function getCertifications(userId: number): Promise<Certification[]> {
    await new Promise(resolve => setTimeout(resolve, 200));
    // TODO: Заменить на API запрос: api.get(`/users/${userId}/certifications`)
    return [...mockCertifications];
}

/**
 * Получить сертификат пользователя по ID
 * TODO: GET /api/users/:userId/certifications/:id
 */
export async function getCertificationById(userId: number, id: number): Promise<Certification | null> {
    await new Promise(resolve => setTimeout(resolve, 200));
    // TODO: Заменить на API запрос: api.get(`/users/${userId}/certifications/${id}`)
    return mockCertifications.find(cert => cert.id === id) || null;
}

export { mockCertifications };
