<script setup lang="ts">
import { ProjectRolesManagementPage } from '@pages/project-roles';

definePageMeta({
    middleware: 'manager',
    layout: 'default'
});
</script>

<template>
    <ProjectRolesManagementPage />
</template>
