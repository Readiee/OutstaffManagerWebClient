import { ref } from 'vue';
import { selectCandidateForRole } from '../api';

export const useSelectCandidateForRole = () => {
    const isSelecting = ref(false);
    const error = ref<string | null>(null);
    
    const selectCandidate = async (roleId: number, employeeId: number): Promise<boolean> => {
        isSelecting.value = true;
        error.value = null;
        
        try {
            await selectCandidateForRole(roleId, employeeId);
            return true;
        } catch (e) {
            error.value = 'Ошибка при выборе кандидата';
            return false;
        } finally {
            isSelecting.value = false;
        }
    };
    
    return {
        selectCandidate,
        isSelecting,
        error
    };
};
