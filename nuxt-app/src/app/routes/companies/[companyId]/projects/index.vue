<script setup lang="ts">
import { ProjectsManagementPage } from '@pages/projects';

definePageMeta({
  layout: 'default',
  middleware: 'manager'
});
</script>

<template>
  <ProjectsManagementPage />
</template>