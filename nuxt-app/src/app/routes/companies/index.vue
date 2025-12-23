<script setup lang="ts">
import { CompaniesPage } from '@pages/companies';

definePageMeta({
  layout: 'default',
  middleware: ['auth', 'manager'],
});

setPageLayout('default');
</script>

<template>
  <CompaniesPage />
</template>
