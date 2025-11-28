import type { Role } from '@shared';

export interface User {
    id: number;
    name: string;
    role: Role;
    avatar?: string;
    email: string;
}
