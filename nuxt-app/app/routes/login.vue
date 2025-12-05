<script setup lang="ts">
import LoginPage from '@pages/login/ui/LoginPage.vue';

definePageMeta({
  layout: 'auth',
  middleware: 'guest'
});
</script>

<template>
  <LoginPage />
</template>
