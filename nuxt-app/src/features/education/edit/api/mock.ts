// TODO: replace with real API in ./requests when backend is ready
import { type Education, type EducationBackend, mapEducation } from '@entities/education';
import { mockEducation } from '@entities/education/api';
import type { UpdateEducationRequest } from './types';

export async function updateEducation(
  employeeId: number,
  educationId: number,
  data: UpdateEducationRequest
): Promise<Education> {
  const idx = mockEducation.findIndex(e => e.id === educationId);
  if (idx === -1) throw new Error('Not found');
  const old = mockEducation[idx]!;
  const updated: EducationBackend = {
    id: old.id,
    institution: data.institution ?? old.institution,
    location: data.location ?? old.location,
    degree: data.degree ?? old.degree,
    field: data.field ?? old.field,
    grade: data.grade ?? old.grade,
    startDate: data.startDate ?? old.startDate,
    endDate: data.endDate ?? old.endDate,
    currentEducation: data.currentEducation ?? old.currentEducation,
    description: data.description ?? old.description,
  };
  mockEducation[idx] = updated;
  await new Promise(r => setTimeout(r, 120));
  return mapEducation(updated);
}
