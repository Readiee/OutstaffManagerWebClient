<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';

import { getProjectIdByToken } from '@shared/api/approval';

import { ProjectDetailsPanel } from '@widgets/project-details-panel';
import { ROLES } from '@shared';

const route = useRoute();
const token = route.params.token as string;

const projectId = ref<number | null>(null);
const loading = ref(true);

onMounted(async () => {
    try {
        if (!token) {
            loading.value = false;
            return;
        }

        projectId.value = await getProjectIdByToken(token);
        alert(projectId.value);
    } catch (e) {
        console.error('Failed to load project for review', e);
    } finally {
        loading.value = false;
    }
});
</script>

<template>
    <div class="h-full bg-surface-50 dark:bg-surface-950">
        hello
        <div v-if="loading" class="flex items-center justify-center h-full">
            <ProgressSpinner />
        </div>
        <div v-else-if="projectId" class="h-full">
            project id: {{ projectId }}
            <ProjectDetailsPanel 
                :projectId="projectId"
                :reviewToken="token"
            />
        </div>
    </div>
</template>
