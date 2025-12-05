<script setup lang="ts">
import { ProjectsPage } from '@pages/projects';

definePageMeta({
  layout: 'default',
  middleware: 'auth'
});
</script>

<template>
  <ProjectsPage />
</template>
