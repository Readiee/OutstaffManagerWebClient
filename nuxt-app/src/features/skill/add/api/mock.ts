// TODO: replace with real API in ../api/requests when backend is ready
import type { Skill } from '@entities/skill';
import { mapSkill, type SkillBackend } from '@entities/skill/api';
import { addEmployeeSkillMock, getEmployeeSkillsMock } from '@entities/skill/api/mock-data';
import type { AddSkillRequest } from './types';

export async function addSkillToEmployee(employeeId: number, data: AddSkillRequest): Promise<Skill> {
  const nextId = (getEmployeeSkillsMock(employeeId).at(-1)?.id ?? 0) + 1;
  const backend: SkillBackend = {
    id: nextId,
    name: String(data.skill_id), // NOTE: in a real app, you would resolve skill_id to name
    level: data.level,
    description: data.description,
  };
  addEmployeeSkillMock(employeeId, backend);
  await new Promise(r => setTimeout(r, 120));
  return mapSkill(backend);
}
