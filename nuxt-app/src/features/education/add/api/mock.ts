// TODO: replace with real API in ./requests when backend is ready
import { type Education, type EducationBackend, mapEducation } from '@entities/education';
import { mockEducation } from '@entities/education/api';
import type { AddEducationRequest } from './types';

export async function addEducationToEmployee(employeeId: number, educationData: AddEducationRequest): Promise<Education> {
  const nextId = (mockEducation.at(-1)?.id ?? 0) + 1;
  const backend: EducationBackend = { id: nextId, ...educationData };
  mockEducation.push(backend);
  await new Promise(r => setTimeout(r, 150));
  return mapEducation(backend);
}
