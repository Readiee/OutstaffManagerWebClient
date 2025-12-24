// TODO: replace with real API in ./index when backend is ready
import { mockCertifications } from '@entities/certification/api';

export async function deleteCertificationFromEmployee(employeeId: number, certificationId: number): Promise<void> {
  const idx = mockCertifications.findIndex(c => c.id === certificationId);
  if (idx !== -1) mockCertifications.splice(idx, 1);
  await new Promise(r => setTimeout(r, 120));
}
