import { apiClient } from './client';

export const getProjectIdByToken = async (token: string): Promise<number> => {
    const { project_id } = await apiClient<{ project_id: number }>(`/approval/${token}/projectId`);
    return project_id;
}
