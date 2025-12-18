// TODO: replace with real API; temporary in-memory store for employee skills
import type { SkillBackend } from './types';

const store: Record<number, SkillBackend[]> = {};

export function getEmployeeSkillsMock(employeeId: number): SkillBackend[] {
  if (!store[employeeId]) store[employeeId] = [];
  return store[employeeId];
}

export function addEmployeeSkillMock(employeeId: number, skill: SkillBackend) {
  if (!store[employeeId]) store[employeeId] = [];
  store[employeeId].push(skill);
}

export function deleteEmployeeSkillMock(employeeId: number, skillId: number) {
  if (!store[employeeId]) return;
  const idx = store[employeeId].findIndex(s => s.id === skillId);
  if (idx !== -1) store[employeeId].splice(idx, 1);
}
