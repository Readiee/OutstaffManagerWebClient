<script setup lang="ts">
import { RecentProjectsList } from '@widgets/projects/recent-projects-list';
import { SessionRoleSwitcher } from '@features/session-role-switcher';
</script>

<template>
  <div class="p-4 flex flex-col gap-6">
    <!-- Recent Projects Feature -->
    <RecentProjectsList />
  </div>
</template>

<style scoped>
</style>
