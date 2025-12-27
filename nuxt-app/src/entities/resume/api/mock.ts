import type { Resume } from '../model/types';
import { getEmployeeById } from '@entities/employee';
import { getEmployeeSkillsMock } from '@entities/skill/api/mock-data';
import { mapSkill } from '@entities/skill/api/mappers';
import { mockEducation, mapEducation } from '@entities/education/api';
import { mockWorkExperiences, mapWorkExperience } from '@entities/work-experience/api';

export async function getResumeMock(employeeId: number): Promise<Resume> {
  const employee = await getEmployeeById(employeeId);
  const skills = getEmployeeSkillsMock(employeeId).map(mapSkill);
  const education = mockEducation.map(mapEducation);
  const work = mockWorkExperiences.map(mapWorkExperience);

  return {
    title: 'FRONTEND-РАЗРАБОТЧИК',
    name: employee?.name || 'Сотрудник',
    avatar: employee?.avatar,
    email: 'example@gmail.com',
    location: 'Город, Страна',
    summary:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur.',
    skills,
    education,
    work,
    createdAt: new Date().toISOString()
  } satisfies Resume;
}
