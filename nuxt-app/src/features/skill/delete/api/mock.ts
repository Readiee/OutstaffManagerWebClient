// TODO: replace with real API in ./index when backend is ready
import { deleteEmployeeSkillMock } from '@entities/skill/api/mock-data';

export async function deleteSkillFromEmployee(employeeId: number, skillId: number): Promise<void> {
  deleteEmployeeSkillMock(employeeId, skillId);
  await new Promise(r => setTimeout(r, 100));
}
