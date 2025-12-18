// TODO: replace with real API in ./requests when backend is ready
import { type WorkExperience, type WorkExperienceBackend, mapWorkExperience } from '@entities/work-experience';
import { mockWorkExperiences } from '@entities/work-experience/api';
import type { AddWorkExperienceRequest } from './types';

export async function addWorkExperienceToEmployee(employeeId: number, data: AddWorkExperienceRequest): Promise<WorkExperience> {
  const nextId = (mockWorkExperiences.at(-1)?.id ?? 0) + 1;
  const backend: WorkExperienceBackend = {
    id: nextId,
    jobname: data.jobTitle,
    client: data.company,
    location: data.location,
    startDate: data.startDate,
    endDate: data.endDate,
    currentJob: data.currentJob,
    description: data.description
  };
  mockWorkExperiences.push(backend);
  await new Promise(r => setTimeout(r, 150));
  return mapWorkExperience(backend);
}
