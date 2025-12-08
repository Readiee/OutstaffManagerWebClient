<script setup lang="ts">
import { ref } from 'vue';

const props = defineProps<{
    initialWidth?: number;
    minWidth?: number;
    maxWidth?: number;
}>();

const panelWidth = ref(props.initialWidth || 420);
const isResizing = ref(false);

const startResize = () => {
    isResizing.value = true;
    document.addEventListener('mousemove', handleResize);
    document.addEventListener('mouseup', stopResize);
    document.body.style.userSelect = 'none';
};

const handleResize = (e: MouseEvent) => {
    if (!isResizing.value) return;
    
    // Width = MouseX - ContainerLeft.
    if (containerRef.value) {
        const containerRect = containerRef.value.getBoundingClientRect();
        const newWidth = e.clientX - containerRect.left;
        
        const min = props.minWidth || 300;
        const max = props.maxWidth || 600;
        
        panelWidth.value = Math.max(min, Math.min(newWidth, max));
    }
};

const stopResize = () => {
    isResizing.value = false;
    document.removeEventListener('mousemove', handleResize);
    document.removeEventListener('mouseup', stopResize);
    document.body.style.userSelect = '';
};

const containerRef = ref<HTMLElement | null>(null);
</script>

<template>
    <div class="flex flex-col h-full min-h-[calc(100vh-3.1rem)]" ref="containerRef">
        <div v-if="$slots['top-panel']" class="shrink-0 border-b border-surface-200 dark:border-surface-700">
            <slot name="top-panel" />
        </div>
        <div class="flex flex-1 overflow-hidden relative">
            <div 
                class="shrink-0 border-r border-surface-200 dark:border-surface-700 overflow-y-auto bg-surface-50 dark:bg-surface-900"
                :style="{ width: `${panelWidth}px` }"
            >
                <slot name="left-panel" />
            </div>
            
            <!-- Resize Handle -->
            <div 
                class="w-1 cursor-col-resize hover:bg-primary-500 active:bg-primary-600 transition-colors absolute z-20 h-full opacity-0 hover:opacity-100 active:opacity-100"
                :style="{ left: `${panelWidth}px` }"
                @mousedown="startResize"
            ></div>

            <div class="flex-1 overflow-y-auto bg-surface-0 dark:bg-surface-900">
                <slot name="right-panel" />
            </div>
        </div>
    </div>
</template>

