import { addCandidateToRole, removeCandidateFromRole } from '../api';

export const useAssignCandidateToRole = () => {
    const isAssigning = ref(false);
    const error = ref<string | null>(null);
    
    const assignCandidate = async (roleId: number, employeeId: number): Promise<boolean> => {
        isAssigning.value = true;
        error.value = null;
        
        try {
            await addCandidateToRole(roleId, employeeId);
            return true;
        } catch (e) {
            error.value = 'Ошибка при добавлении кандидата';
            return false;
        } finally {
            isAssigning.value = false;
        }
    };
    
    const removeCandidate = async (roleId: number, employeeId: number): Promise<boolean> => {
        isAssigning.value = true;
        error.value = null;
        
        try {
            await removeCandidateFromRole(roleId, employeeId);
            return true;
        } catch (e) {
            error.value = 'Ошибка при удалении кандидата';
            return false;
        } finally {
            isAssigning.value = false;
        }
    };
    
    return {
        assignCandidate,
        removeCandidate,
        isAssigning,
        error
    };
};
