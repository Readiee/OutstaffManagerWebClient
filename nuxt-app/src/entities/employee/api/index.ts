import type { Employee } from '../model/types';

// TODO: Replace with real API calls when backend is ready

/**
 * Mock data for employees
 */
const mockEmployees: Employee[] = [
    {
        id: 1,
        name: 'Иванов Иван Иванович',
        avatar: undefined,
        projectsCount: 5,
        skills: [
            { name: 'JavaScript', level: 'senior' },
            { name: 'TypeScript', level: 'senior' },
            { name: 'Vue.js', level: 'middle' }
        ],
    },
    {
        id: 2,
        name: 'Петрова Анна Сергеевна',
        avatar: undefined,
        projectsCount: 3,
        skills: [
            { name: 'Python', level: 'senior' },
            { name: 'Django', level: 'middle' },
            { name: 'PostgreSQL', level: 'middle' }
        ],
        
    },
    {
        id: 3,
        name: 'Сидоров Петр Александрович',
        avatar: undefined,
        projectsCount: 7,
        skills: [
            { name: 'React', level: 'senior' },
            { name: 'Node.js', level: 'senior' },
            { name: 'MongoDB', level: 'middle' }
        ],
    },
    {
        id: 4,
        name: 'Козлова Мария Дмитриевна',
        avatar: undefined,
        projectsCount: 2,
        skills: [
            { name: 'UI/UX Design', level: 'middle' },
            { name: 'Figma', level: 'senior' },
            { name: 'Adobe XD', level: 'middle' }
        ],
        
    },
    {
        id: 5,
        name: 'Смирнов Алексей Викторович',
        avatar: undefined,
        projectsCount: 4,
        skills: [
            { name: 'Java', level: 'senior' },
            { name: 'Spring Boot', level: 'senior' },
            { name: 'Microservices', level: 'middle' }
        ],
    },
    {
        id: 6,
        name: 'Новикова Елена Павловна',
        avatar: undefined,
        projectsCount: 6,
        skills: [
            { name: 'DevOps', level: 'senior' },
            { name: 'Docker', level: 'senior' },
            { name: 'Kubernetes', level: 'middle' }
        ],
        
    },
    {
        id: 7,
        name: 'Морозов Дмитрий Андреевич',
        avatar: undefined,
        projectsCount: 1,
        skills: [
            { name: 'C#', level: 'junior' },
            { name: '.NET', level: 'junior' },
            { name: 'SQL Server', level: 'junior' }
        ],
    },
    {
        id: 8,
        name: 'Волкова Ольга Николаевна',
        avatar: undefined,
        projectsCount: 8,
        skills: [
            { name: 'Project Management', level: 'senior' },
            { name: 'Agile', level: 'senior' },
            { name: 'Scrum', level: 'senior' }
        ],
        
    },
    {
        id: 9,
        name: 'Лебедев Сергей Игоревич',
        avatar: undefined,
        projectsCount: 3,
        skills: [
            { name: 'PHP', level: 'middle' },
            { name: 'Laravel', level: 'middle' },
            { name: 'MySQL', level: 'middle' }
        ],
    },
    {
        id: 10,
        name: 'Соколова Татьяна Владимировна',
        avatar: undefined,
        projectsCount: 5,
        skills: [
            { name: 'QA Testing', level: 'senior' },
            { name: 'Selenium', level: 'middle' },
            { name: 'Jest', level: 'middle' }
        ],
        
    },
    {
        id: 11,
        name: 'Павлов Андрей Михайлович',
        avatar: undefined,
        projectsCount: 2,
        skills: [
            { name: 'Go', level: 'middle' },
            { name: 'gRPC', level: 'junior' },
            { name: 'Redis', level: 'middle' }
        ],
    },
    {
        id: 12,
        name: 'Федорова Наталья Олеговна',
        avatar: undefined,
        projectsCount: 4,
        skills: [
            { name: 'Data Science', level: 'senior' },
            { name: 'Machine Learning', level: 'middle' },
            { name: 'TensorFlow', level: 'middle' }
        ],
        
    }
];

/**
 * Get all employees
 * @returns Promise with array of employees
 */
export async function getEmployees(): Promise<Employee[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    return [...mockEmployees];
}

/**
 * Get employee by ID
 * @param id - Employee ID
 * @returns Promise with employee or null if not found
 */
export async function getEmployeeById(id: number): Promise<Employee | null> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockEmployees.find(employee => employee.id === id) || null;
}