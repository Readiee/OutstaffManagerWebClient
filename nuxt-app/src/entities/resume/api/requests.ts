import { apiClient } from '@shared/api';

export const exportResumeToDocx = async (employeeId: number) => {
    return await apiClient(`/employee/${employeeId}/resume/docx`, {
        responseType: 'blob'
    });
};
