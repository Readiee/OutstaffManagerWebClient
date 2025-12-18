import { apiClient } from '@shared';
import { type WorkExperience, type WorkExperienceBackend, mapWorkExperience } from '@entities/work-experience';
import type { AddWorkExperienceRequest } from './types';

/**
 * Add work experience to employee
 * POST /employee/{employeeId}/work_experience
 */
export async function addWorkExperienceToEmployee(employeeId: number, workExperienceData: AddWorkExperienceRequest): Promise<WorkExperience> {
    // Map frontend fields to backend fields
    const backendData = {
        jobname: workExperienceData.jobTitle,
        client: workExperienceData.company,
        location: workExperienceData.location,
        startDate: workExperienceData.startDate,
        endDate: workExperienceData.endDate,
        currentJob: workExperienceData.currentJob,
        description: workExperienceData.description
    };

    const response = await apiClient<WorkExperienceBackend>(`/employee/${employeeId}/work_experience`, {
        method: 'POST',
        body: backendData
    });
    return mapWorkExperience(response);
}
