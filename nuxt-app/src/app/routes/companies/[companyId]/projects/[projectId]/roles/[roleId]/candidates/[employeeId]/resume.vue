<script setup lang="ts">
import {ResumePage} from '@pages/resume';

definePageMeta({
    middleware: 'manager',
    layout: 'default'
});
</script>

<template>
    <ResumePage/>
</template>
