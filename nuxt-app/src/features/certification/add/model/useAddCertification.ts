import { ref } from 'vue';
import type { Certification } from '@entities/certification';
import { addCertificationToEmployee } from '../api';
import type { AddCertificationRequest } from '../api/types';

export function useAddCertification() {
    const isLoading = ref(false);
    const error = ref<string | null>(null);

    const addCertification = async (employeeId: number, certificationData: AddCertificationRequest): Promise<Certification | null> => {
        try {
            isLoading.value = true;
            error.value = null;
            
            const result = await addCertificationToEmployee(employeeId, certificationData);
            return result;
        } catch (err) {
            error.value = err instanceof Error ? err.message : 'Failed to add certification';
            return null;
        } finally {
            isLoading.value = false;
        }
    };

    return {
        addCertification,
        isLoading,
        error
    };
}
