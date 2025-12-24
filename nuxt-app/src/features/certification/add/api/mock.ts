// TODO: replace with real API in ./requests when backend is ready
import { type Certification, type CertificationBackend, mapCertification } from '@entities/certification';
import { mockCertifications } from '@entities/certification/api';
import type { AddCertificationRequest } from './types';

export async function addCertificationToEmployee(employeeId: number, certificationData: AddCertificationRequest): Promise<Certification> {
  // naive mock: push to shared mock array; in real API would be per-employee
  const nextId = (mockCertifications.at(-1)?.id ?? 0) + 1;
  const backend: CertificationBackend = { id: nextId, ...certificationData };
  mockCertifications.push(backend);
  await new Promise(r => setTimeout(r, 150));
  return mapCertification(backend);
}
