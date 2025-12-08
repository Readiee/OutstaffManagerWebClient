<script setup lang="ts">
import { ProjectsGrid } from '@widgets/projects-grid';

</script>

<template>
    <div class="p-6 h-full flex flex-col">
        <SectionHeader title="Проекты" class="mb-6 shrink-0" />
        <div class="flex-1 min-h-0">
            <ProjectsGrid />
        </div>
    </div>
</template>
