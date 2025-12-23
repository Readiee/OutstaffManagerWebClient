<script setup lang="ts">
import ProjectRolesReviewPage from '@pages/review/ui/ProjectRolesReviewPage.vue';

definePageMeta({
  layout: 'review',
  middleware: ['review'],
});
</script>

<template>
  <ProjectRolesReviewPage />
</template>
