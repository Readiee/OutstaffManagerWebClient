export type EducationBackend = {
    id: number;
    institution: string;
    location: string;
    degree: string;
    field: string;
    grade?: string;
    start_date: string;
    end_date: string | null;
    current_education: boolean;
    description?: string;
};
