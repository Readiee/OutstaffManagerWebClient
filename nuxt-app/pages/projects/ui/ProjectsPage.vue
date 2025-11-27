<script setup lang="ts">
import { ProjectCard, getProjects } from '@entities/project';
import type { Project } from '@entities/project';
import { ref, computed, onMounted } from 'vue';
import { useSessionStore } from '@entities/session';

const sessionStore = useSessionStore();
const userRole = computed(() => sessionStore.user?.role);

const projects = ref<Project[]>([]);

onMounted(async () => {
    projects.value = await getProjects();
});
</script>

<template>
  <section class="projects p-4 flex flex-col">
    <SectionHeader title="Проекты" />

    <div class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
      <ProjectCard v-for="project in projects" :key="project.id" :project="project" :role="userRole" />
    </div>
  </section>
</template>