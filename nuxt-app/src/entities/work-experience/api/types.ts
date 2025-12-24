export type WorkExperienceBackend = {
    id: number;
    jobname: string; // Note: backend uses "jobname" instead of "jobTitle"
    client: string; 
    location: string;
    startDate: string;
    endDate: string;
    currentJob: boolean;
    description?: string;
};
