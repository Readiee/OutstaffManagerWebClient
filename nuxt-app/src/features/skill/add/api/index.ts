import type { Skill } from '@entities/skill';
import { mockSkills } from '@entities/skill/api';

/**
 * Добавить навык к роли
 * TODO: POST /api/roles/:roleId/skills
 */
export async function addSkillToRole(roleId: number, skillData: Omit<Skill, 'id'>): Promise<Skill> {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    // TODO: Заменить на API запрос: api.post('/roles/' + roleId + '/skills', skillData)
    
    // TODO: Убрать манипуляцию с mock при подключении backend
    const newSkill: Skill = {
        ...skillData,
        id: mockSkills.length + 1
    };
    
    mockSkills.push(newSkill);
    return newSkill;
}

/**
 * Получить список доступных навыков для выбора
 * TODO: GET /api/skills/available
 * TODO is this really needed??
 */
export async function getAvailableSkills(): Promise<{ name: string; id: number }[]> {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    // TODO: Заменить на API запрос
    
    // Mock данные доступных навыков
    return [
        { id: 1, name: 'JavaScript' },
        { id: 2, name: 'TypeScript' },
        { id: 3, name: 'Vue.js' },
        { id: 4, name: 'React' },
        { id: 5, name: 'Node.js' },
        { id: 6, name: 'Python' },
        { id: 7, name: 'Java' },
        { id: 8, name: 'C#' },
        { id: 9, name: 'Go' },
        { id: 10, name: 'Rust' },
        { id: 11, name: 'Project Management' },
        { id: 12, name: 'Agile/Scrum' },
        { id: 13, name: 'Team Leadership' },
        { id: 14, name: 'Business Analysis' },
        { id: 15, name: 'UI/UX Design' },
        { id: 16, name: 'Database Design' },
        { id: 17, name: 'DevOps' },
        { id: 18, name: 'Testing/QA' },
        { id: 19, name: 'Communication' },
        { id: 20, name: 'Problem Solving' }
    ];
}
