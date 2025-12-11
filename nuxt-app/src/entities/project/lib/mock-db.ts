// TODO: Заменить на реальные данные из API при подключении backend
// Mock database для разработки

import type { Project } from '../model/types';

export const mockProjects: Project[] = [
    {
        id: 1,
        title: 'Разработка мобильного приложения',
        company: 'ООО "ТехноСофт"',
        companyId: 1,
        description: 'Создание кроссплатформенного мобильного приложения для управления задачами с интеграцией облачных сервисов',
        status: 'Активный',
        createdAt: '15.11.2024',
        startDate: '09.05.2025',
        endDate: '09.05.2025',
        rolesCount: 5,
        role: 'Frontend Developer'
    },
    {
        id: 2,
        title: 'Внедрение CRM системы',
        company: 'ООО "ТехноСофт"',
        companyId: 1,
        description: 'Разработка и внедрение корпоративной CRM системы для автоматизации работы с клиентами',
        status: 'Согласование',
        createdAt: '10.11.2024',
        rolesCount: 3
    },
    {
        id: 3,
        title: 'Модернизация веб-портала',
        company: 'ООО "ТехноСофт"',
        companyId: 1,
        description: 'Обновление дизайна и функционала корпоративного веб-портала с миграцией на современный стек технологий',
        status: 'Ожидает',
        createdAt: '08.11.2024',
        rolesCount: 7,
        role: 'UI/UX Designer'
    },
    {
        id: 4,
        title: 'Система аналитики данных',
        company: 'ООО "ТехноСофт"',
        companyId: 1,
        description: 'Разработка платформы для сбора, обработки и визуализации больших объемов данных',
        status: 'Активный',
        createdAt: '05.11.2024',
        rolesCount: 4
    },
    {
        id: 5,
        title: 'Интернет-магазин электроники',
        company: 'ООО "ТехноСофт"',
        companyId: 1,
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
        companyId: 2,
        description: 'Разработка системы автоматизации складских операций с интеграцией сканеров штрих-кодов',
        status: 'Завершен',
        createdAt: '20.10.2024',
        rolesCount: 3
    },
    {
        id: 7,
        title: 'Образовательная платформа',
        company: 'НОУ "Знание"',
        companyId: 3,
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
        companyId: 4,
        description: 'Разработка платформы для онлайн-бронирования номеров в отелях с интеграцией платежных систем',
        status: 'Отменен',
        createdAt: '15.10.2024',
        rolesCount: 4
    },
    {
        id: 9,
        title: 'Корпоративный мессенджер',
        company: 'ПАО "КомТех"',
        companyId: 5,
        description: 'Создание защищенного корпоративного мессенджера с шифрованием и файловым хранилищем',
        status: 'Согласование',
        createdAt: '12.10.2024',
        rolesCount: 5
    },
    {
        id: 10,
        title: 'Приложение для фитнес-трекинга',
        company: 'ООО "ЗдоровьеТех"',
        companyId: 6,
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
        companyId: 7,
        description: 'Создание маркетплейса для поиска исполнителей и заказчиков фриланс-услуг',
        status: 'Черновик',
        createdAt: '05.10.2024',
        rolesCount: 8
    },
    {
        id: 12,
        title: 'Система управления проектами',
        company: 'АО "ПроектМенеджмент"',
        companyId: 8,
        description: 'Разработка комплексной системы для планирования, контроля и отчетности по проектам',
        status: 'Ожидает',
        createdAt: '01.10.2024',
        rolesCount: 6,
        role: 'Project Manager'
    }
];
