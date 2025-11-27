<script setup lang="ts">
import { TheSidebar } from '@widgets/sidebar';
import { TheBreadcrumbs } from '@widgets/breadcrumbs';
</script>

<template>
    <div class="flex min-h-screen bg-surface-50 dark:bg-surface-900">
        <TheSidebar class="fixed md:sticky left-0 top-0 h-screen z-20 shrink-0" />
        
        <!-- Main content -->
        <div class="flex-1 min-w-0 w-full overflow-x-hidden">
            <div class="p-0 ">
                <TheBreadcrumbs class="py-3! m-0 p-0 border-b border-surface-200 dark:border-surface-700" />
                <div class="bg-surface-0 dark:bg-surface-900 p-0 min-h-[calc(100vh-3.1rem)]">
                    <slot />
                </div>
            </div>
        </div>
    </div>
</template>
