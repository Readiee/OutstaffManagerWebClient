export type Role = 'Компания' | 'Сотрудник' | 'Менеджер';

export interface User {
    id: number;
    name: string;
    role: Role;
    avatar?: string;
    email: string;
}
