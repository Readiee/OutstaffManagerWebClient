import { apiClient } from '@shared';
import { type WorkExperience, type WorkExperienceBackend, mapWorkExperience } from '@entities/work-experience';
import type { UpdateWorkExperienceRequest } from './types';

/**
 * Update work experience for employee
 * PUT /employee/{employeeId}/work_experience/{workExperienceId}
 */
export async function updateWorkExperience(
    employeeId: number,
    workExperienceId: number,
    data: UpdateWorkExperienceRequest
): Promise<WorkExperience> {
    // Map frontend fields to backend fields (partial)
    const backendData: Partial<Record<keyof WorkExperienceBackend, any>> = {};
    if (data.jobTitle !== undefined) backendData.jobname = data.jobTitle;
    if (data.company !== undefined) backendData.client = data.company; // confirm backend 'client' spelling
    if (data.location !== undefined) backendData.location = data.location;
    if (data.startDate !== undefined) backendData.startDate = data.startDate;
    if (data.endDate !== undefined) backendData.endDate = data.endDate;
    if (data.currentJob !== undefined) backendData.currentJob = data.currentJob;
    if (data.description !== undefined) backendData.description = data.description;

    const response = await apiClient<WorkExperienceBackend>(`/employee/${employeeId}/work_experience/${workExperienceId}`, {
        method: 'PUT',
        body: backendData
    });
    return mapWorkExperience(response);
}
