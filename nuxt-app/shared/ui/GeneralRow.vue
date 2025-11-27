<template>
    <div class="border-b border-t border-surface-200 dark:border-surface-800 
    py-2 flex items-center justify-between bg-surface-0 dark:bg-surface-900
    cursor-pointer">
        <div class="flex items-center gap-3 overflow-hidden">
            <slot name="start"></slot>
        </div>
        <div class="flex items-center gap-3 shrink-0">
            <slot name="end"></slot>
        </div>
    </div>
</template>
