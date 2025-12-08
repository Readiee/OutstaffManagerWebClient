import type { ProjectRole } from '../model/types';

export const mockProjectRoles: ProjectRole[] = [
    {
        id: 1,
        title: 'Backend-разработчик',
        skills: [
            { name: 'Senior Skill', level: 'senior' },
            { name: 'Middle Skill', level: 'middle' },
            { name: 'Middle Skill', level: 'middle' },
            { name: 'Middle Skill', level: 'middle' },
            { name: 'Junior Skill', level: 'junior' },
            { name: 'AnyLevel Skill', level: 'any' }, 
        ],
        candidatesCount: 0,
    },
    {
        id: 2,
        title: 'Frontend-разработчик',
        skills: [
            { name: 'Senior Skill', level: 'senior' },
            { name: 'Middle Skill', level: 'middle' },
            { name: 'Middle Skill', level: 'middle' },
            { name: 'Junior Skill', level: 'junior' },
            { name: 'AnyLevel Skill', level: 'any' },
        ],
        candidatesCount: 12,
    },
    {
        id: 3,
        title: 'UI/UX-дизайнер',
        skills: [
            { name: 'Senior Skill', level: 'senior' },
            { name: 'Middle Skill', level: 'middle' },
            { name: 'Middle Skill', level: 'middle' },
            { name: 'Middle Skill', level: 'middle' },
            { name: 'Junior Skill', level: 'junior' },
            { name: 'AnyLevel Skill', level: 'any' },
        ],
        candidatesCount: 3,
        selectionStatus: 'Отобран',
        resumeStatus: 'Резюме скорректировано',
    },
];

export const mockEmployeeRoles: ProjectRole[] = [
    {
        id: 1,
        title: 'UI/UX-дизайнер',
        skills: [
            { name: 'Senior Skill', level: 'senior' },
            { name: 'Middle Skill', level: 'middle' },
            { name: 'Middle Skill', level: 'middle' },
            { name: 'Middle Skill', level: 'middle' },
            { name: 'Junior Skill', level: 'junior' },
        ],
        selectionStatus: 'Отобран',
        resumeStatus: 'Резюме скорректировано',
    },
    {
        id: 2,
        title: 'Frontend-разработчик',
        skills: [
            { name: 'Senior Skill', level: 'senior' },
            { name: 'Middle Skill', level: 'middle' },
            { name: 'Middle Skill', level: 'middle' },
            { name: 'Middle Skill', level: 'middle' },
            { name: 'Junior Skill', level: 'junior' },
        ],
        selectionStatus: 'Не отобран',
        resumeStatus: 'Оригинальное резюме',
    },
];

export const mockClientRoles: ProjectRole[] = [
    {
        id: 1,
        title: 'Backend-разработчик',
        skills: [
            { name: 'Senior Skill', level: 'senior' },
            { name: 'Middle Skill', level: 'middle' },
            { name: 'Middle Skill', level: 'middle' },
            { name: 'Middle Skill', level: 'middle' },
            { name: 'Junior Skill', level: 'junior' },
            { name: 'AnyLevel Skill', level: 'any' },
        ],
        selectedCandidate: {
            id: 1,
            name: 'Анатолий Обухов',
            avatar: 'https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png',
        },
    },
];
