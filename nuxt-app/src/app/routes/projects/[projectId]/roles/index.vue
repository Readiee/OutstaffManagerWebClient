<script setup lang="ts">
import { ProjectRolesEmployeePage, ProjectRolesCompanyPage } from '@pages/project-roles';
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
  <ProjectRolesEmployeePage v-if="userRole === ROLES.EMPLOYEE" />
  <ProjectRolesCompanyPage v-else-if="userRole === ROLES.COMPANY" />
  <div v-else class="p-4 text-center text-surface-500">
    Страница недоступна для вашей роли
  </div>
</template>
