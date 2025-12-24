<script setup lang="ts">
import { LoginPage } from '@pages/login';

definePageMeta({
  layout: 'auth',
  middleware: 'guest'
});

setPageLayout('auth');
</script>

<template>
  <LoginPage />
</template>
