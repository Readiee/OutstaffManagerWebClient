import { ref } from 'vue';
import { deleteEducationFromEmployee } from '../api';

export function useDeleteEducation() {
    const isLoading = ref(false);
    const error = ref<string | null>(null);

    const deleteEducation = async (employeeId: number, educationId: number): Promise<boolean> => {
        try {
            isLoading.value = true;
            error.value = null;
            
            await deleteEducationFromEmployee(employeeId, educationId);
            return true;
        } catch (err) {
            error.value = err instanceof Error ? err.message : 'Failed to delete education';
            return false;
        } finally {
            isLoading.value = false;
        }
    };

    return {
        deleteEducation,
        isLoading,
        error
    };
}
