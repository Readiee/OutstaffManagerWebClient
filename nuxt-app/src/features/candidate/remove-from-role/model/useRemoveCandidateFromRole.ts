import { removeCandidateFromRole } from '../api';

export const useRemoveCandidateFromRole = () => {
    const isRemoving = ref(false);
    const error = ref<string | null>(null);
    
    const removeCandidate = async (roleId: number, employeeId: number): Promise<boolean> => {
        isRemoving.value = true;
        error.value = null;
        
        try {
            await removeCandidateFromRole(roleId, employeeId);
            return true;
        } catch (e) {
            error.value = 'Ошибка при удалении кандидата';
            return false;
        } finally {
            isRemoving.value = false;
        }
    };
    
    return {
        removeCandidate,
        isRemoving,
        error
    };
};
