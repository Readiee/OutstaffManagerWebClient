import type { Education } from '../model/types';
import type { EducationBackend } from './types';

export function mapEducation(edu: EducationBackend): Education {
    return {
        id: edu.id,
        institution: edu.institution,
        location: edu.location,
        degree: edu.degree,
        field: edu.field,
        grade: edu.grade,
        startDate: edu.startDate,
        endDate: edu.endDate,
        currentEducation: edu.currentEducation,
        description: edu.description
    };
}
