<script setup lang="ts">
import { LoginPage } from '@pages/login';

definePageMeta({
  layout: 'auth',
  middleware: 'guest'
});
</script>

<template>
  <LoginPage />
</template>
