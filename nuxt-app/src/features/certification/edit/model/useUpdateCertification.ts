import { ref } from 'vue';
import type { Certification } from '@entities/certification';
import { updateCertification } from '../api/requests';
import type { UpdateCertificationRequest } from '../api/types';

export function useUpdateCertification() {
    const isLoading = ref(false);
    const error = ref<string | null>(null);

    const update = async (
        employeeId: number,
        certificationId: number,
        data: UpdateCertificationRequest
    ): Promise<Certification | null> => {
        try {
            isLoading.value = true;
            error.value = null;
            const result = await updateCertification(employeeId, certificationId, data);
            return result;
        } catch (err) {
            error.value = err instanceof Error ? err.message : 'Failed to update certification';
            return null;
        } finally {
            isLoading.value = false;
        }
    };

    return { update, isLoading, error };
}
