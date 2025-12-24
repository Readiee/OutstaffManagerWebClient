// TODO: replace with real API in ./index when backend is ready
import { mockEducation } from '@entities/education/api';

export async function deleteEducationFromEmployee(employeeId: number, educationId: number): Promise<void> {
  const idx = mockEducation.findIndex(e => e.id === educationId);
  if (idx !== -1) mockEducation.splice(idx, 1);
  await new Promise(r => setTimeout(r, 120));
}
