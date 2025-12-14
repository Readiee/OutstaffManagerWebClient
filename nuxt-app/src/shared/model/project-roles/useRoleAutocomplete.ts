import { ref } from 'vue';
import { availableRoles } from './constants';

export const useRoleAutocomplete = () => {
    const selectedRole = ref<string | null>(null);
    const roleSuggestions = ref<typeof availableRoles>([]);

    const searchRole = (event: { query: string }) => {
        if (!event.query.trim().length) {
            roleSuggestions.value = [...availableRoles];
        } else {
            roleSuggestions.value = availableRoles.filter(role => 
                role.label.toLowerCase().includes(event.query.toLowerCase())
            );
        }
    };

    const resetSelection = () => {
        selectedRole.value = null;
    };

    return {
        selectedRole,
        roleSuggestions,
        searchRole,
        resetSelection,
    };
};
