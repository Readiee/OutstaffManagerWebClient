import type { Role } from './types';

export const ROLES = {
  COMPANY: 'Компания',
  EMPLOYEE: 'Сотрудник',
  MANAGER: 'Менеджер',
} as const satisfies Record<string, Role>;

export const ALL_ROLES = Object.values(ROLES);