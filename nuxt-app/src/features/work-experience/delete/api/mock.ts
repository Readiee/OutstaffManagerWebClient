// TODO: replace with real API in ./index when backend is ready
import { mockWorkExperiences } from '@entities/work-experience/api';

export async function deleteWorkExperienceFromEmployee(employeeId: number, workExperienceId: number): Promise<void> {
  const idx = mockWorkExperiences.findIndex(e => e.id === workExperienceId);
  if (idx !== -1) mockWorkExperiences.splice(idx, 1);
  await new Promise(r => setTimeout(r, 120));
}
