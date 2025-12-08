import type { Company } from '../model/types';

// TODO: Replace with real API calls when backend is ready

/**
 * Mock data for companies
 */
const mockCompanies: Company[] = [
    {
        id: 1,
        name: 'ООО "ТехноСофт"',
        avatar: undefined,
        description: 'Короткое описание Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s',
        status: 'Активный клиент',
        registrationDate: '10.10.2025',
        projectsCount: 12,
        draftProjectsCount: 2,
        awaitingProjectsCount: 1,
        approvalProjectsCount: 3,
        activeProjectsCount: 6
    },
    {
        id: 2,
        name: 'ПАО "Инновации"',
        avatar: undefined,
        projectsCount: 8,
        draftProjectsCount: 1,
        awaitingProjectsCount: 2,
        approvalProjectsCount: 1,
        activeProjectsCount: 4
    },
    {
        id: 3,
        name: 'АО "Цифровые решения"',
        avatar: undefined,
        projectsCount: 15,
        draftProjectsCount: 3,
        awaitingProjectsCount: 2,
        approvalProjectsCount: 4,
        activeProjectsCount: 6
    },
    {
        id: 4,
        name: 'ООО "ДатаПро"',
        avatar: undefined,
        projectsCount: 6,
        draftProjectsCount: 0,
        awaitingProjectsCount: 1,
        approvalProjectsCount: 2,
        activeProjectsCount: 3
    },
    {
        id: 5,
        name: 'ИП Петров А.С.',
        avatar: undefined,
        projectsCount: 3,
        draftProjectsCount: 1,
        awaitingProjectsCount: 0,
        approvalProjectsCount: 1,
        activeProjectsCount: 1
    },
    {
        id: 6,
        name: 'ООО "Логистика+"',
        avatar: undefined,
        projectsCount: 9,
        draftProjectsCount: 2,
        awaitingProjectsCount: 1,
        approvalProjectsCount: 2,
        activeProjectsCount: 4
    },
    {
        id: 7,
        name: 'НОУ "Знание"',
        avatar: undefined,
        projectsCount: 5,
        draftProjectsCount: 1,
        awaitingProjectsCount: 1,
        approvalProjectsCount: 1,
        activeProjectsCount: 2
    },
    {
        id: 8,
        name: 'ООО "ТурСервис"',
        avatar: undefined,
        projectsCount: 7,
        draftProjectsCount: 0,
        awaitingProjectsCount: 2,
        approvalProjectsCount: 2,
        activeProjectsCount: 3
    },
    {
        id: 9,
        name: 'ПАО "КомТех"',
        avatar: undefined,
        projectsCount: 11,
        draftProjectsCount: 2,
        awaitingProjectsCount: 2,
        approvalProjectsCount: 3,
        activeProjectsCount: 4
    },
    {
        id: 10,
        name: 'ООО "ЗдоровьеТех"',
        avatar: undefined,
        projectsCount: 4,
        draftProjectsCount: 1,
        awaitingProjectsCount: 0,
        approvalProjectsCount: 1,
        activeProjectsCount: 2
    },
    {
        id: 11,
        name: 'ИП Сидорова М.В.',
        avatar: undefined,
        projectsCount: 2,
        draftProjectsCount: 1,
        awaitingProjectsCount: 0,
        approvalProjectsCount: 0,
        activeProjectsCount: 1
    },
    {
        id: 12,
        name: 'АО "ПроектМенеджмент"',
        avatar: undefined,
        projectsCount: 13,
        draftProjectsCount: 3,
        awaitingProjectsCount: 2,
        approvalProjectsCount: 3,
        activeProjectsCount: 5
    }
];

/**
 * Get all companies
 * @returns Promise with array of companies
 */
export async function getCompanies(): Promise<Company[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    return [...mockCompanies];
}

/**
 * Get company by ID
 * @param id - Company ID
 * @returns Promise with company or null if not found
 */
export async function getCompanyById(id: number): Promise<Company | null> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockCompanies.find(company => company.id === id) || null;
}

/**
 * Get companies with active projects
 * @returns Promise with array of companies that have active projects
 */
export async function getCompaniesWithActiveProjects(): Promise<Company[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockCompanies.filter(company => (company.activeProjectsCount || 0) > 0);
}
