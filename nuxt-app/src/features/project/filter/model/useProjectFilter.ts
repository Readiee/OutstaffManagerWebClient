import { ref, watch, type Ref } from 'vue';
import { getProjects, type Project, type ProjectQueryParams } from '@entities/project';


export function useProjectFilter(baseParams: () => ProjectQueryParams = () => ({})) {
    const projects = ref<Project[]>([]);
    const loading = ref(false);

    const searchQuery = ref('');
    const sortOrder = ref('newest');
    const statusFilter = ref<string | null>(null);

    const fetchProjects = async () => {
        loading.value = true;
        try {
            const params: ProjectQueryParams = {
                ...baseParams(),
                search: searchQuery.value || undefined,
                sort: sortOrder.value || undefined,
                status: statusFilter.value || undefined,
            };
            projects.value = await getProjects(params);
        } finally {
            loading.value = false;
        }
    };

    watch([searchQuery, sortOrder, statusFilter], () => {
        fetchProjects();
    });

    return {
        projects,
        loading,
        searchQuery,
        sortOrder,
        statusFilter,
        fetchProjects
    };
}
