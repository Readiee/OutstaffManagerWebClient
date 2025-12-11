<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useSessionStore } from '@entities/session';
import { ProjectCard, type Project, getRecentProjects } from '@entities/project/';

const sessionStore = useSessionStore();
const userRole = computed(() => sessionStore.user?.role);

const projects = ref<Project[]>([]);

// TODO: replace by useRecentProjects()
onMounted(async () => {
    projects.value = await getRecentProjects();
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
</script>

<template>
    <section class="recent-projects">
        <SectionHeader title="Недавние проекты">
            <template #actions>
                <Button label="Все проекты" @click="navigateTo('/projects')" icon="pi pi-chevron-right" iconPos="right" />
            </template>
        </SectionHeader>
        
        <Carousel :value="projects" :numVisible="3" :numScroll="3" :responsiveOptions="responsiveOptions" :showIndicators="false">
            <template #item="slotProps">
                <div class="p-2 h-full">
                    <ProjectCard :project="slotProps.data" :role="userRole" />
                </div>
            </template>
        </Carousel>
    </section>
</template>

<style scoped>
</style>
