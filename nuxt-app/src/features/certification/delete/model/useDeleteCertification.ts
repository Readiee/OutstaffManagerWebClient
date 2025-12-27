import { ref } from 'vue';
import { deleteCertificationFromEmployee } from '../api';

export function useDeleteCertification() {
    const isLoading = ref(false);
    const error = ref<string | null>(null);

    const deleteCertification = async (employeeId: number, certificationId: number): Promise<boolean> => {
        try {
            isLoading.value = true;
            error.value = null;
            
            await deleteCertificationFromEmployee(employeeId, certificationId);
            return true;
        } catch (err) {
            error.value = err instanceof Error ? err.message : 'Failed to delete certification';
            return false;
        } finally {
            isLoading.value = false;
        }
    };

    return {
        deleteCertification,
        isLoading,
        error
    };
}
