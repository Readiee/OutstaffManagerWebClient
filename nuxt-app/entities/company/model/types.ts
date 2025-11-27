export interface Company {
    id: number;
    name: string;
    avatar?: string;
    projectsCount: number;
    draftProjectsCount?: number;
    awaitingProjectsCount?: number;
    approvalProjectsCount?: number;
    activeProjectsCount?: number;
}
