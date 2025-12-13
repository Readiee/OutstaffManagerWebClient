<script setup lang="ts">
import { EmployeesPage } from '@pages/employees';

definePageMeta({
  layout: 'default',
  middleware: ['auth', 'manager']
});
</script>

<template>
  <EmployeesPage />
</template>
