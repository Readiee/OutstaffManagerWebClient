import type { Education } from '../model/types';
import type { EducationBackend } from './types';
import { formatIsoDate } from '@shared';

export function mapEducation(edu: EducationBackend): Education {
    return {
        id: edu.id,
        institution: edu.institution,
        location: edu.location,
        degree: edu.degree,
        field: edu.field,
        grade: edu.grade,
        startDate: formatIsoDate(edu.start_date),
        endDate: formatIsoDate(edu.end_date || ''),
        currentEducation: edu.current_education,
        description: edu.description
    };
}
