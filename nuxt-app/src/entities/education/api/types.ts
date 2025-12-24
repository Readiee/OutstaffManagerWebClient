export type EducationBackend = {
    id: number;
    institution: string;
    location: string;
    degree: string;
    field: string;
    grade?: string;
    startDate: string;
    endDate: string;
    currentEducation: boolean;
    description?: string;
};
