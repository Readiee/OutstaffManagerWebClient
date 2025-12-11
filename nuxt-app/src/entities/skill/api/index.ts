// TODO: Заменить на реальные API-вызовы при подключении backend

import type { Skill } from '../model/types';

// Mock data for development
const mockSkills: Skill[] = [
    {
        id: 1,
        name: 'Vue.js',
        level: 'senior',
        description: 'Advanced Vue.js development with Composition API and Nuxt.js',
        maxLength: 100
    },
    {
        id: 2,
        name: 'Project Management',
        level: 'middle',
        description: 'Experience with Agile methodologies and team coordination',
        maxLength: 150
    },
    {
        id: 3,
        name: 'TypeScript',
        level: 'junior',
        description: 'Basic TypeScript knowledge for type-safe JavaScript development',
        maxLength: 200
    }
];

/**
 * Получить все навыки
 * TODO: GET /api/skills
 */
export async function getSkills(): Promise<Skill[]> {
    await new Promise(resolve => setTimeout(resolve, 200));
    // TODO: Заменить на API запрос
    return [...mockSkills];
}

/**
 * Получить навык по ID
 * TODO: GET /api/skills/:id
 */
export async function getSkillById(id: number): Promise<Skill | null> {
    await new Promise(resolve => setTimeout(resolve, 200));
    // TODO: Заменить на API запрос
    return mockSkills.find(skill => skill.id === id) || null;
}

export { mockSkills };