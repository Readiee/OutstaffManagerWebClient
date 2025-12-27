import type { Role } from '@shared';

export type User = {
    id: number;
    name: string;
    role: Role;
    avatar?: string;
    email: string;
}
