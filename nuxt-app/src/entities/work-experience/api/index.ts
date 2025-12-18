// TODO: Заменить на реальные API-вызовы при подключении backend

import type { WorkExperience } from '../model/types';
import { 
    getEmployeeWorkExperience, 
    getEmployeeWorkExperienceById,
    mapWorkExperience,
    type WorkExperienceBackend 
} from './requests';

// Mock data for development - matches backend structure
const mockWorkExperiences: WorkExperienceBackend[] = [
    {
        id: 1,
        jobname: 'Senior Full-Stack Developer',
        client: 'Tech Solutions Inc.',
        location: 'New York, NY',
        startDate: '2022',
        endDate: '2024',
        currentJob: true,
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur adipisicing elit.'
    },
    {
        id: 2,
        jobname: 'Middle Frontend Developer',
        client: 'Digital Agency Co.',
        location: 'San Francisco, CA',
        startDate: '2020',
        endDate: '2022',
        currentJob: false,
        description: 'Developed responsive web applications using Vue.js and React. Collaborated with design teams to implement pixel-perfect UI components.'
    },
    {
        id: 3,
        jobname: 'Junior Developer',
        client: 'StartUp Hub',
        location: 'Austin, TX',
        startDate: '2018',
        endDate: '2020',
        currentJob: false,
        description: 'Started my career as a junior developer working on various web projects. Gained experience in JavaScript, HTML, CSS, and modern frameworks.'
    }
];

/**
 * Получить опыт работы пользователя
 * TODO: Replace with getEmployeeWorkExperience(userId) when backend is ready
 */
export async function getWorkExperiences(userId: number): Promise<WorkExperience[]> {
    await new Promise(resolve => setTimeout(resolve, 200));
    // TODO: Заменить на API запрос: getEmployeeWorkExperience(userId)
    return mockWorkExperiences.map(mapWorkExperience);
}

/**
 * Получить опыт работы пользователя по ID
 * TODO: Replace with getEmployeeWorkExperienceById(userId, id) when backend is ready
 */
export async function getWorkExperienceById(userId: number, id: number): Promise<WorkExperience | null> {
    await new Promise(resolve => setTimeout(resolve, 200));
    // TODO: Заменить на API запрос: getEmployeeWorkExperienceById(userId, id)
    const exp = mockWorkExperiences.find(e => e.id === id);
    return exp ? mapWorkExperience(exp) : null;
}

// Export the real API functions for future use
export { 
    getEmployeeWorkExperience,
    getEmployeeWorkExperienceById,
    mapWorkExperience,
    type WorkExperienceBackend 
};

export { mockWorkExperiences };
