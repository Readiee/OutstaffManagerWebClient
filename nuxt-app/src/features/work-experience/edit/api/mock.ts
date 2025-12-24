// TODO: replace with real API in ./requests when backend is ready
import { type WorkExperience, type WorkExperienceBackend, mapWorkExperience } from '@entities/work-experience';
import { mockWorkExperiences } from '@entities/work-experience/api';
import type { UpdateWorkExperienceRequest } from './types';

export async function updateWorkExperience(
  employeeId: number,
  workExperienceId: number,
  data: UpdateWorkExperienceRequest
): Promise<WorkExperience> {
  const idx = mockWorkExperiences.findIndex(w => w.id === workExperienceId);
  if (idx === -1) throw new Error('Not found');
  const old = mockWorkExperiences[idx]!;
  const updated: WorkExperienceBackend = {
    id: old.id,
    jobname: old.jobname,
    client: old.client,
    location: old.location,
    startDate: old.startDate,
    endDate: old.endDate,
    currentJob: old.currentJob,
    description: old.description,
    ...(data.jobTitle !== undefined ? { jobname: data.jobTitle } : {}),
    ...(data.company !== undefined ? { client: data.company } : {}),
    ...(data.location !== undefined ? { location: data.location } : {}),
    ...(data.startDate !== undefined ? { startDate: data.startDate } : {}),
    ...(data.endDate !== undefined ? { endDate: data.endDate } : {}),
    ...(data.currentJob !== undefined ? { currentJob: data.currentJob } : {}),
    ...(data.description !== undefined ? { description: data.description } : {}),
  };
  mockWorkExperiences[idx] = updated;
  await new Promise(r => setTimeout(r, 120));
  return mapWorkExperience(updated);
}
