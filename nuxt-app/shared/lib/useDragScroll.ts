import { ref, onMounted, onUnmounted, type Ref } from 'vue';

export function useDragScroll(container: Ref<HTMLElement | null>) {
    let isDragging = false;
    let startX = 0;
    let scrollLeft = 0;

    const onMouseDown = (e: MouseEvent) => {
        if (!container.value) return;
        isDragging = true;
        startX = e.pageX - container.value.offsetLeft;
        scrollLeft = container.value.scrollLeft;
        container.value.style.cursor = 'grabbing';
    };

    const onMouseMove = (e: MouseEvent) => {
        if (!isDragging || !container.value) return;
        e.preventDefault();
        const x = e.pageX - container.value.offsetLeft;
        const walk = (x - startX) * 1.5;
        container.value.scrollLeft = scrollLeft - walk;
    };

    const stopDragging = () => {
        isDragging = false;
        if (container.value) {
            container.value.style.cursor = 'grab';
        }
    };

    return {
        onMouseDown,
        onMouseMove,
        onMouseUp: stopDragging,
        onMouseLeave: stopDragging
    };
}
