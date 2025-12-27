import type { Education } from '@entities/education';

export type AddEducationRequest = Omit<Education, 'id'>;
