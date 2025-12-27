<script setup lang="ts">
import { EmployeesPage } from '@pages/employees';

definePageMeta({
  layout: 'default',
  middleware: ['auth', 'manager']
});

setPageLayout('default');
</script>

<template>
  <EmployeesPage />
</template>
