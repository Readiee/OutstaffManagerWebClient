import type { Education } from '@entities/education/model/types';
import type { WorkExperience } from '@entities/work-experience/model/types';
import type { Certification } from '@entities/certification/model/types';
import type { Skill } from '@entities/skill/model/types';

export type Resume = {
  title?: string;
  name: string;
  avatar?: string;
  email?: string;
  location?: string;
  summary?: string;
  skills: Skill[];
  education: Education[];
  work: WorkExperience[];
  certifications: Certification[];
  createdAt?: string;
};
