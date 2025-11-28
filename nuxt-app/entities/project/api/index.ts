import type { Project } from '../model/types';

// TODO: Replace with real API calls when backend is ready

/**
 * Mock data for projects
 */
const mockProjects: Project[] = [
    {
        id: 1,
        title: 'Разработка мобильного приложения',
        company: 'ООО "ТехноСофт"',
        description: 'Создание кроссплатформенного мобильного приложения для управления задачами с интеграцией облачных сервисов',
        status: 'Активный',
        createdAt: '15.11.2024',
        rolesCount: 5,
        role: 'Frontend Developer'
    },
    {
        id: 2,
        title: 'Внедрение CRM системы',
        company: 'ПАО "Инновации"',
        description: 'Разработка и внедрение корпоративной CRM системы для автоматизации работы с клиентами',
        status: 'Согласование',
        createdAt: '10.11.2024',
        rolesCount: 3
    },
    {
        id: 3,
        title: 'Модернизация веб-портала',
        company: 'АО "Цифровые решения"',
        description: 'Обновление дизайна и функционала корпоративного веб-портала с миграцией на современный стек технологий',
        status: 'Ожидает',
        createdAt: '08.11.2024',
        rolesCount: 7,
        role: 'UI/UX Designer'
    },
    {
        id: 4,
        title: 'Система аналитики данных',
        company: 'ООО "ДатаПро"',
        description: 'Разработка платформы для сбора, обработки и визуализации больших объемов данных',
        status: 'Активный',
        createdAt: '05.11.2024',
        rolesCount: 4
    },
    {
        id: 5,
        title: 'Интернет-магазин электроники',
        company: 'ИП Петров А.С.',
        description: 'Создание полнофункционального интернет-магазина с системой оплаты и доставки',
        status: 'Черновик',
        createdAt: '01.11.2024',
        rolesCount: 2,
        role: 'Backend Developer'
    },
    {
        id: 6,
        title: 'Автоматизация складского учета',
        company: 'ООО "Логистика+"',
        description: 'Разработка системы автоматизации складских операций с интеграцией сканеров штрих-кодов',
        status: 'Завершен',
        createdAt: '20.10.2024',
        rolesCount: 3
    },
    {
        id: 7,
        title: 'Образовательная платформа',
        company: 'НОУ "Знание"',
        description: 'Создание онлайн-платформы для дистанционного обучения с видеоконференциями и тестированием',
        status: 'Активный',
        createdAt: '18.10.2024',
        rolesCount: 6,
        role: 'Full Stack Developer'
    },
    {
        id: 8,
        title: 'Система бронирования отелей',
        company: 'ООО "ТурСервис"',
        description: 'Разработка платформы для онлайн-бронирования номеров в отелях с интеграцией платежных систем',
        status: 'Отменен',
        createdAt: '15.10.2024',
        rolesCount: 4
    },
    {
        id: 9,
        title: 'Корпоративный мессенджер',
        company: 'ПАО "КомТех"',
        description: 'Создание защищенного корпоративного мессенджера с шифрованием и файловым хранилищем',
        status: 'Согласование',
        createdAt: '12.10.2024',
        rolesCount: 5
    },
    {
        id: 10,
        title: 'Приложение для фитнес-трекинга',
        company: 'ООО "ЗдоровьеТех"',
        description: 'Разработка мобильного приложения для отслеживания физической активности и питания',
        status: 'Активный',
        createdAt: '08.10.2024',
        rolesCount: 3,
        role: 'Mobile Developer'
    },
    {
        id: 11,
        title: 'Платформа для фриланса',
        company: 'ИП Сидорова М.В.',
        description: 'Создание маркетплейса для поиска исполнителей и заказчиков фриланс-услуг',
        status: 'Черновик',
        createdAt: '05.10.2024',
        rolesCount: 8
    },
    {
        id: 12,
        title: 'Система управления проектами',
        company: 'АО "ПроектМенеджмент"',
        description: 'Разработка комплексной системы для планирования, контроля и отчетности по проектам',
        status: 'Ожидает',
        createdAt: '01.10.2024',
        rolesCount: 6,
        role: 'Project Manager'
    }
];

/**
 * Get all projects
 * @returns Promise with array of projects
 */
export async function getProjects(): Promise<Project[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    return [...mockProjects];
}

/**
 * Get recent projects (last 6)
 * @returns Promise with array of recent projects
 */
export async function getRecentProjects(): Promise<Project[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockProjects.slice(0, 6);
}

/**
 * Get project by ID
 * @param id - Project ID
 * @returns Promise with project or null if not found
 */
export async function getProjectById(id: number): Promise<Project | null> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockProjects.find(project => project.id === id) || null;
}
