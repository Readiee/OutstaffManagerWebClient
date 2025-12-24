import { apiClient } from './client';

export const getProjectIdByToken = async (token: string): Promise<number> => {
    const { projectId } = await apiClient<{ projectId: number }>(`/approval/${token}/projectId`);
    return projectId;
}
