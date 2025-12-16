<script setup lang="ts">
import { ProjectListPanel } from '@widgets/project-list-panel';
import { ProjectDetailsPanel } from '@widgets/project-details-panel';
import { ROLES } from '@shared';

const route = useRoute();
const router = useRouter();

const selectedProjectId = computed({
    get: () => {
        const p = route.query.project;
        return p ? Number(p) : undefined;
    },
    set: (val) => {
        if (val) {
            router.replace({ query: { project: val } });
        } else {
            router.replace({ query: {} });
        }
    }
});

const handleSelectProject = (pId: number) => {
    selectedProjectId.value = pId;
};
</script>

<template>
    <SplitPanelLayout>
        <template #left-panel>
            <ProjectListPanel 
                :selectedProjectId="selectedProjectId"
                :userRole="ROLES.EMPLOYEE"
                :showCreateButton="false"
                @select="handleSelectProject"
            />
        </template>
        
        <template #right-panel>
            <ProjectDetailsPanel 
                v-if="selectedProjectId"
                :projectId="selectedProjectId"
                :userRole="ROLES.EMPLOYEE"
            />
        </template>
    </SplitPanelLayout>
</template>
