// TODO: Заменить на реальные API-вызовы при подключении backend

import type { WorkExperience } from '../model/types';

// Mock data for development
const mockWorkExperiences: WorkExperience[] = [
    {
        id: 1,
        jobTitle: 'Senior Full-Stack Developer',
        company: 'Tech Solutions Inc.',
        location: 'New York, NY',
        startDate: '2022',
        endDate: '2024',
        currentJob: true,
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur adipisicing elit.'
    },
    {
        id: 2,
        jobTitle: 'Middle Frontend Developer',
        company: 'Digital Agency Co.',
        location: 'San Francisco, CA',
        startDate: '2020',
        endDate: '2022',
        currentJob: false,
        description: 'Developed responsive web applications using Vue.js and React. Collaborated with design teams to implement pixel-perfect UI components.'
    },
    {
        id: 3,
        jobTitle: 'Junior Developer',
        company: 'StartUp Hub',
        location: 'Austin, TX',
        startDate: '2018',
        endDate: '2020',
        currentJob: false,
        description: 'Started my career as a junior developer working on various web projects. Gained experience in JavaScript, HTML, CSS, and modern frameworks.'
    }
];

/**
 * Получить опыт работы пользователя
 * TODO: GET /api/users/:userId/work-experience
 */
export async function getWorkExperiences(userId: number): Promise<WorkExperience[]> {
    await new Promise(resolve => setTimeout(resolve, 200));
    // TODO: Заменить на API запрос: api.get(`/users/${userId}/work-experience`)
    return [...mockWorkExperiences];
}

/**
 * Получить опыт работы пользователя по ID
 * TODO: GET /api/users/:userId/work-experience/:id
 */
export async function getWorkExperienceById(userId: number, id: number): Promise<WorkExperience | null> {
    await new Promise(resolve => setTimeout(resolve, 200));
    // TODO: Заменить на API запрос: api.get(`/users/${userId}/work-experience/${id}`)
    return mockWorkExperiences.find(exp => exp.id === id) || null;
}

export { mockWorkExperiences };
