export interface Company {
    id: number;
    name: string;
    avatar?: string;
    description?: string;
    status?: string;
    registrationDate?: string;
    projectsCount: number;
    draftProjectsCount?: number;
    awaitingProjectsCount?: number;
    approvalProjectsCount?: number;
    activeProjectsCount?: number;
}
