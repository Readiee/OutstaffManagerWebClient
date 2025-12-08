<script setup lang="ts">
import { ProjectsManagementPage } from '@pages/projects';

definePageMeta({
  layout: 'default',
  middleware: 'auth'
});
</script>

<template>
  <ProjectsManagementPage />
</template>