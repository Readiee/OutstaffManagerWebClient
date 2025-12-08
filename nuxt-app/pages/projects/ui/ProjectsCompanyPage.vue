<script setup lang="ts">
import { getProjects, type Project } from '@entities/project';
import { ProjectListPanel } from '@widgets/project-list-panel';
import { ProjectDetailsPanel } from '@widgets/project-details-panel';
import { ROLES } from '@shared';

const route = useRoute();
const router = useRouter();

const projects = ref<Project[]>([]);
const loading = ref(true);

const selectedProjectId = computed({
    get: () => {
        const p = route.query.project;
        return p ? Number(p) : null;
    },
    set: (val) => {
        if (val) {
            router.replace({ query: { project: val } });
        } else {
            router.replace({ query: {} });
        }
    }
});

const loadData = async () => {
    loading.value = true;
    projects.value = await getProjects();
    
    if (!selectedProjectId.value && projects.value.length > 0) {
        selectedProjectId.value = projects.value[0]?.id || null;
    }
    
    loading.value = false;
};

const handleSelectProject = (pId: number) => {
    selectedProjectId.value = pId;
};

onMounted(loadData);
</script>

<template>
    <div v-if="loading" class="flex items-center mt-20">
        <ProgressSpinner />
    </div>
    
    <SplitPanelLayout v-else>
        <template #left-panel>
            <ProjectListPanel 
                :projects="projects"
                :selectedProjectId="selectedProjectId"
                :userRole="ROLES.COMPANY"
                :showCreateButton="false"
                @select="handleSelectProject"
            />
        </template>
        
        <template #right-panel>
            <ProjectDetailsPanel 
                v-if="selectedProjectId"
                :projectId="selectedProjectId"
                :userRole="ROLES.COMPANY"
            />
        </template>
    </SplitPanelLayout>
</template>
