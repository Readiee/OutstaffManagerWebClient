import { ref } from 'vue';
import type { Education } from '@entities/education';
import { updateEducation } from '../api/requests';
import type { UpdateEducationRequest } from '../api/types';

export function useUpdateEducation() {
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  const update = async (
    employeeId: number,
    educationId: number,
    data: UpdateEducationRequest
  ): Promise<Education | null> => {
    try {
      isLoading.value = true;
      error.value = null;
      const result = await updateEducation(employeeId, educationId, data);
      return result;
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to update education';
      return null;
    } finally {
      isLoading.value = false;
    }
  };

  return { update, isLoading, error };
}
