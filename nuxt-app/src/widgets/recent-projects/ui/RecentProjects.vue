<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useSessionStore } from '@entities/session';
import { ProjectCard, type Project, getRecentProjects } from '@entities/project/';
import { ROLES } from '@shared';

const sessionStore = useSessionStore();
const userRole = computed(() => sessionStore.user?.role);

const projects = ref<Project[]>([]);

// TODO: replace by useRecentProjects()
const loading = ref(true);
onMounted(async () => {
    projects.value = await getRecentProjects();
    loading.value = false;
});

const responsiveOptions = ref([
    {
        breakpoint: '1400px',
        numVisible: 3,
        numScroll: 3
    },
    {
        breakpoint: '1199px',
        numVisible: 2,
        numScroll: 2
    },
    {
        breakpoint: '767px',
        numVisible: 1,
        numScroll: 1
    }
]);

const router = useRouter();

const handleNavigateToProject = (projectId: string) => {
    let path = `/projects?project=${projectId}`;
    if (userRole.value === ROLES.MANAGER) {
        path = `/companies/${projects.value.find(p => p.id === projectId)?.companyId}` + path;
    }
    router.push(path);
};
</script>

<template>
    <section class="recent-projects">
        <SectionHeader title="Недавние проекты">
            <template #actions>
                <Button label="Все проекты" @click="navigateTo('/projects')" icon="pi pi-chevron-right" iconPos="right" />
            </template>
        </SectionHeader>
        
        <Carousel v-if="projects.length > 0" :value="projects" :numVisible="3" :numScroll="3" :responsiveOptions="responsiveOptions" :showIndicators="false">
            <template #item="slotProps">
                <div class="p-2 h-full">
                    <ProjectCard 
                        @click="handleNavigateToProject(slotProps.data.id)" 
                        :project="slotProps.data" 
                        :role="userRole"
                    />
                </div>
            </template>
        </Carousel>
        <ProgressSpinner v-else-if="loading" />
        <p v-else-if="projects.length === 0">Нет недавних проектов</p>
    </section>
</template>

<style scoped>
</style>
