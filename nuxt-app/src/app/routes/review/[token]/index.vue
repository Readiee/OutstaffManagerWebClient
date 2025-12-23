<script setup lang="ts">
import ProjectReviewPage from '@pages/review/ui/ProjectReviewPage.vue';

definePageMeta({
  layout: 'review',
  middleware: ['review'],
});
</script>

<template>
  <ProjectReviewPage />
</template>
