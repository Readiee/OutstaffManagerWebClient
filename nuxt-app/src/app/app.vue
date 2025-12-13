<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
import { useSessionStore } from '@entities/session';

const sessionStore = useSessionStore();

onMounted(() => {
    sessionStore.initAuth();
});
</script>
