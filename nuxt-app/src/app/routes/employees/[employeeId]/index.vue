<script setup lang="ts">
import EmployeeDetailsPage from '@pages/employees/ui/EmployeeDetailsPage.vue';

definePageMeta({
    layout: 'default',
    middleware: ['auth', 'manager']
});
</script>

<template>
    <EmployeeDetailsPage/>
</template>
