<script setup lang="ts">
import type { Company } from '../model/types';

defineProps<{
    company: Company;
}>();
</script>

<template>
    <div class="flex items-start gap-4 p-4">
        <Avatar 
            v-if="company.avatar"
            :image="company.avatar" 
            size="xlarge"
            shape="circle" 
        />
        <Avatar 
            v-else 
            :label="company.name.substring(0, 2).toUpperCase()" 
            size="xlarge"
            shape="circle"
            class="bg-surface-200 dark:bg-surface-700 text-surface-600 dark:text-surface-200"
        />
        <div class="flex-1 min-w-0">
            <div class="flex items-center gap-2 mb-1">
                <h2 class="text-xl font-bold text-surface-900 dark:text-surface-0">
                    {{ company.name }}
                </h2>
                <TheTag v-if="company.status" :value="company.status" severity="success" />
                <span v-if="company.registrationDate" class="text-sm text-surface-500">
                    • Зарегистрирован {{ company.registrationDate }}
                </span>
            </div>
            <p v-if="company.description" class="text-sm text-surface-600 dark:text-surface-400 line-clamp-2">
                {{ company.description }}
            </p>
        </div>
        <slot name="actions" />
    </div>
</template>
