import type { Education } from '@entities/education';

export type UpdateEducationRequest = Partial<Omit<Education, 'id'>>;
