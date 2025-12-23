<script setup lang="ts">
import { ProjectsGridPage, ProjectsEmployeePage, ProjectsCompanyPage } from '@pages/projects';
import { useSessionStore } from '@entities/session';
import { ROLES } from '@shared';

definePageMeta({
  layout: 'default',
  middleware: 'auth'
});

setPageLayout('default');

const sessionStore = useSessionStore();
const userRole = computed(() => sessionStore.user?.role);
</script>

<template>
  <ProjectsGridPage v-if="userRole === ROLES.MANAGER" />
  <ProjectsEmployeePage v-else-if="userRole === ROLES.EMPLOYEE" />
  <ProjectsCompanyPage v-else-if="userRole === ROLES.COMPANY" />
</template>
