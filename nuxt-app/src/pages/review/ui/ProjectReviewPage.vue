<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';

import { getProjectIdByToken } from '@shared/api/approval';

import { ProjectDetailsPanel } from '@widgets/project-details-panel';
import { ROLES } from '@shared';

const route = useRoute();
const token = `Bearer ${route.params.token}`;

const projectId = ref<number | null>(null);
const loading = ref(true);

onMounted(async () => {
    try {
        if (!token) {
            loading.value = false;
            return;
        }


        projectId.value = await getProjectIdByToken(token);
    } catch (e) {
        console.error('Failed to load project for review', e);
    } finally {
        loading.value = false;
    }
});
</script>

<template>
    <div class="h-full bg-surface-50 dark:bg-surface-950">
        <div v-if="loading" class="flex items-center justify-center h-full">
            <ProgressSpinner />
        </div>
        <div v-else-if="projectId" class="h-full">
            <ProjectDetailsPanel 
                :projectId="projectId"
                :userRole="ROLES.COMPANY"
                :reviewToken="token"
            />
        </div>
    </div>
</template>
