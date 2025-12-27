import { ref } from 'vue';
import { deleteWorkExperienceFromEmployee } from '../api';

export function useDeleteWorkExperience() {
    const isLoading = ref(false);
    const error = ref<string | null>(null);

    const deleteWorkExperience = async (employeeId: number, workExperienceId: number): Promise<boolean> => {
        try {
            isLoading.value = true;
            error.value = null;
            
            await deleteWorkExperienceFromEmployee(employeeId, workExperienceId);
            return true;
        } catch (err) {
            error.value = err instanceof Error ? err.message : 'Failed to delete work experience';
            return false;
        } finally {
            isLoading.value = false;
        }
    };

    return {
        deleteWorkExperience,
        isLoading,
        error
    };
}
