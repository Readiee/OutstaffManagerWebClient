import type { WorkExperience } from '../model/types';
import type { WorkExperienceBackend } from './types';
import { formatIsoDate } from '@shared';

export function mapWorkExperience(exp: WorkExperienceBackend): WorkExperience {
    return {
        id: exp.id,
        jobTitle: exp.jobname, // Map backend "jobname" to frontend "jobTitle"
        company: exp.client, 
        location: exp.location,
        startDate: formatIsoDate(exp.start_date),
        endDate: formatIsoDate(exp.end_date || ''),
        currentJob: exp.current_job,
        description: exp.description
    };
}
