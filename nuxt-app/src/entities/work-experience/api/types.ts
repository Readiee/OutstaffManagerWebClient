export type WorkExperienceBackend = {
    id: number;
    jobname: string; // Note: backend uses "jobname" instead of "jobTitle"
    client: string; 
    location: string;
    start_date: string;
    end_date: string | null;
    current_job: boolean;
    description?: string;
};
