<script setup lang="ts">
definePageMeta({
    middleware: 'manager',
    layout: 'default'
});

const route = useRoute();
const companyId = route.params.companyId;
const projectId = route.params.projectId;
const roleId = route.query.role;
</script>

<template>
    <div class="p-4">
        <h1 class="text-2xl font-bold mb-4">Настройка роли</h1>
        <div class="text-surface-600 mb-4">
            Company: {{ companyId }} | Project: {{ projectId }} | Role: {{ roleId }}
        </div>
        <Card>
            <template #content>
                TODO: Implement Role Management Feature here.
            </template>
        </Card>
        <Button label="Назад к проекту" @click="$router.back()" class="mt-4" />
    </div>
</template>
