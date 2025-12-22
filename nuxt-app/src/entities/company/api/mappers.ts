
import type { Company } from '../model/types';
import type { ClientBackend } from './types';

// Mapper
export function mapClient(c: ClientBackend): Company {
    return {
        id: c.account_id,
        name: c.name,
        avatar: c.avatar,
        description: c.description,
        status: c.status,
        registrationDate: c.registrationDate,
        // projectsCount will be calculated from projects API
        projectsCount: 0,
    };
}
