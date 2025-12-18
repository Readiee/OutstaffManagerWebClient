import type { WorkExperience } from '../model/types';
import type { WorkExperienceBackend } from './types';

export function mapWorkExperience(exp: WorkExperienceBackend): WorkExperience {
    return {
        id: exp.id,
        jobTitle: exp.jobname, // Map backend "jobname" to frontend "jobTitle"
        company: exp.client, 
        location: exp.location,
        startDate: exp.startDate,
        endDate: exp.endDate,
        currentJob: exp.currentJob,
        description: exp.description
    };
}
