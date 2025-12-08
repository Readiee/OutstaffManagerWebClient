import { computed, type Ref, ref } from 'vue';
import type { Project } from '@entities/project';

// TODO: replace by backend-sided filtering
export function useProjectFilter(projects: Ref<Project[]>) {
    const searchQuery = ref('');
    const sortOrder = ref('newest');
    const statusFilter = ref<string | null>(null);

    const filteredProjects = computed(() => {
        let result = [...projects.value];
        
        if (searchQuery.value) {
            const query = searchQuery.value.toLowerCase();
            result = result.filter(p => 
                p.title.toLowerCase().includes(query) ||
                p.description.toLowerCase().includes(query)
            );
        }
        
        if (statusFilter.value) {
            result = result.filter(p => p.status === statusFilter.value);
        }
        
        if (sortOrder.value === 'oldest') {
            result.reverse();
        }
        
        return result;
    });

    return {
        searchQuery,
        sortOrder,
        statusFilter,
        filteredProjects
    };
}
