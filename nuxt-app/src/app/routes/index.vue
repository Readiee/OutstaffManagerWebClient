<script setup lang="ts">
import { HomePage } from '@pages/home';

definePageMeta({
  layout: 'default',
  middleware: 'auth'
});
</script>

<template>
  <HomePage />
</template>
