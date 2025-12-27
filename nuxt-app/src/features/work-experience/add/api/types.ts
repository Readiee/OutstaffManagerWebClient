import type { WorkExperience } from '@entities/work-experience';

export type AddWorkExperienceRequest = Omit<WorkExperience, 'id'>;
