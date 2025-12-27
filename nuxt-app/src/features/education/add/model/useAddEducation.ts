import { ref } from 'vue';
import type { Education } from '@entities/education';
import { addEducationToEmployee } from '../api';
import type { AddEducationRequest } from '../api/types';

export function useAddEducation() {
    const isLoading = ref(false);
    const error = ref<string | null>(null);

    const addEducation = async (employeeId: number, educationData: AddEducationRequest): Promise<Education | null> => {
        try {
            isLoading.value = true;
            error.value = null;
            
            const result = await addEducationToEmployee(employeeId, educationData);
            return result;
        } catch (err) {
            error.value = err instanceof Error ? err.message : 'Failed to add education';
            return null;
        } finally {
            isLoading.value = false;
        }
    };

    return {
        addEducation,
        isLoading,
        error
    };
}
