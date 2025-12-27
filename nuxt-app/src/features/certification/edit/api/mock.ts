// TODO: replace with real API in ./requests when backend is ready
import { type Certification, type CertificationBackend, mapCertification } from '@entities/certification';
import { mockCertifications } from '@entities/certification/api';
import type { UpdateCertificationRequest } from './types';

export async function updateCertification(
  employeeId: number,
  certificationId: number,
  data: UpdateCertificationRequest
): Promise<Certification> {
  const idx = mockCertifications.findIndex(c => c.id === certificationId);
  if (idx === -1) throw new Error('Not found');
  const old = mockCertifications[idx]!;
  const updated: CertificationBackend = {
    id: old.id,
    name: data.name ?? old.name,
    issuer: data.issuer ?? old.issuer,
    date: data.date ?? old.date,
    link: data.link ?? old.link,
  };
  mockCertifications[idx] = updated;
  await new Promise(r => setTimeout(r, 120));
  return mapCertification(updated);
}
