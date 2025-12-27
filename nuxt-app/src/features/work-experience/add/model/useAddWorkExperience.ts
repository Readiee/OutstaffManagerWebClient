import { ref } from 'vue';
import type { WorkExperience } from '@entities/work-experience';
import { addWorkExperienceToEmployee } from '../api';
import type { AddWorkExperienceRequest } from '../api/types';

export function useAddWorkExperience() {
    const isLoading = ref(false);
    const error = ref<string | null>(null);

    const addWorkExperience = async (employeeId: number, workExperienceData: AddWorkExperienceRequest): Promise<WorkExperience | null> => {
        try {
            isLoading.value = true;
            error.value = null;
            
            const result = await addWorkExperienceToEmployee(employeeId, workExperienceData);
            return result;
        } catch (err) {
            error.value = err instanceof Error ? err.message : 'Failed to add work experience';
            return null;
        } finally {
            isLoading.value = false;
        }
    };

    return {
        addWorkExperience,
        isLoading,
        error
    };
}
