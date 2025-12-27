import { addCandidateToRole } from '../api';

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
    
    return {
        assignCandidate,
        isAssigning,
        error
    };
};
