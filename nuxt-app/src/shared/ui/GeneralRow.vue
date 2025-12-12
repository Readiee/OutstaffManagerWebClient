<template>
    <div class="py-2 flex items-center justify-between bg-surface-0 dark:bg-surface-900">
        <div class="flex items-center gap-3 overflow-hidden">
            <slot name="start"></slot>
        </div>
        <div class="flex items-center gap-3 shrink-0">
            <slot name="end"></slot>
        </div>
    </div>
</template>
