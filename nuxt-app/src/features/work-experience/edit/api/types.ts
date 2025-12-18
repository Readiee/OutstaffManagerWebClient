import type { WorkExperience } from '@entities/work-experience';

export type UpdateWorkExperienceRequest = Partial<Omit<WorkExperience, 'id'>>;
