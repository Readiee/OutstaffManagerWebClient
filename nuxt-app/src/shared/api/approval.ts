import { apiClient } from './client';

export const getProjectIdByToken = async (token: string): Promise<number> => {
    const { project_id } = await apiClient<{ project_id: number }>(`/approval/${token}/projectId`);
    return project_id;
}

export const approveProjectByToken = async (token: string) => {
    try {
        const response = await apiClient(`/approval/${token}/approve`, {
            method: 'POST'
        });
        return { success: true, data: response };
    } catch (error: any) {
        if (error.response?.status === 400 && error.data) {
            return { success: false, errors: error.data };
        }
        throw error;
    }
}

export const rejectProjectByToken = async (token: string) => {
    try {
        const response = await apiClient(`/approval/${token}/reject`, {
            method: 'POST'
        });
        return { success: true, data: response };
    } catch (error: any) {
        if (error.response?.status === 400 && error.data) {
            return { success: false, errors: error.data };
        }
        throw error;
    }
}
