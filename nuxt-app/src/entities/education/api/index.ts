// TODO: Заменить на реальные API-вызовы при подключении backend

import type { Education } from '../model/types';
import { 
    getEmployeeEducation, 
    getEmployeeEducationById,
    mapEducation,
    type EducationBackend 
} from './requests';

// Mock data for development - matches backend structure
const mockEducation: EducationBackend[] = [
    {
        id: 1,
        institution: 'Massachusetts Institute of Technology',
        location: 'Cambridge, MA',
        degree: 'Bachelor of Science',
        field: 'Computer Science',
        grade: '4.88/5.00',
        startDate: '2018',
        endDate: '2022',
        currentEducation: false,
        description: 'Focused on algorithms, data structures, and machine learning. Graduated with honors. Participated in research projects on artificial intelligence and natural language processing.'
    },
    {
        id: 2,
        institution: 'Stanford University',
        location: 'Stanford, CA',
        degree: 'Master of Science',
        field: 'Software Engineering',
        grade: '4.92/5.00',
        startDate: '2022',
        endDate: '2024',
        currentEducation: true,
        description: 'Advanced studies in software architecture, distributed systems, and cloud computing. Currently working on thesis related to scalable web applications and microservices.'
    }
];

/**
 * Получить образование пользователя
 * TODO: Replace with getEmployeeEducation(userId) when backend is ready
 */
export async function getEducation(userId: number): Promise<Education[]> {
    await new Promise(resolve => setTimeout(resolve, 200));
    // TODO: Заменить на API запрос: getEmployeeEducation(userId)
    return mockEducation.map(mapEducation);
}

/**
 * Получить образование пользователя по ID
 * TODO: Replace with getEmployeeEducationById(userId, id) when backend is ready
 */
export async function getEducationById(userId: number, id: number): Promise<Education | null> {
    await new Promise(resolve => setTimeout(resolve, 200));
    // TODO: Заменить на API запрос: getEmployeeEducationById(userId, id)
    const edu = mockEducation.find(e => e.id === id);
    return edu ? mapEducation(edu) : null;
}

// Export the real API functions for future use
export { 
    getEmployeeEducation,
    getEmployeeEducationById,
    mapEducation,
    type EducationBackend 
};

export { mockEducation };
