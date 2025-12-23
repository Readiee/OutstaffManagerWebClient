<script setup lang="ts">
import { useTheme } from "@features/color-theme-switcher";

const { isDark, toggleTheme } = useTheme();
</script>

<template>
    <div class="min-h-screen bg-surface-50 dark:bg-surface-900 flex flex-col min-w-full">
        <!-- Top Bar -->
        <header class="h-16 px-6 bg-surface-0 dark:bg-surface-900 border-b border-surface-200 dark:border-surface-700 flex items-center justify-between sticky top-0 z-50">
            <div class="flex items-center">
                <TheLogo />
            </div>
            
            <Button 
                :icon="isDark ? 'pi pi-sun' : 'pi pi-moon'" 
                :label="isDark ? 'Светлая тема' : 'Темная тема'"
                text 
                rounded
                @click="toggleTheme"
            />
        </header>

        <!-- Main Content -->
        <main class="flex-1 min-w-0 w-full overflow-hidden">
            <slot />
        </main>
    </div>
</template>
