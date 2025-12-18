<script setup lang="ts">
import {ResumePage} from '@pages/resume';

definePageMeta({
    middleware: 'auth',
    layout: 'default'
});
</script>

<template>
    <ResumePage/>
</template>
