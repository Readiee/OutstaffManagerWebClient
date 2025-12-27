<script setup lang="ts">
import { HomePage } from '@pages/home';

definePageMeta({
  layout: 'default',
  middleware: 'auth'
});

setPageLayout('default');
</script>

<template>
  <HomePage />
</template>
