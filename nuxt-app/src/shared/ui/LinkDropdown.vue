<template>
    <OverlayPanel 
        ref="overlayPanel"
        :showCloseIcon="false"
        :dismissable="true"
        @hide="handleHide"
    >
        <div class="p-3" style="min-width: 320px;">
            <div class="space-y-3">
                <div v-if="label" class="text-sm font-medium text-surface-700 dark:text-surface-300">
                    {{ label }}
                </div>
                <div>
                    <InputText 
                        v-model="urlValue"
                        class="w-full"
                        placeholder="Ссылка"
                    />
                </div>
                
                <div class="flex gap-2">
                    <Button 
                        label="Отмена" 
                        @click="handleCancel"
                        size="small"
                        class="flex-1"
                        text
                    />
                    <Button 
                        label="Добавить" 
                        @click="handleConfirm"
                        :disabled="!urlValue"
                        size="small"
                        class="flex-1"
                    />
                </div>
            </div>
        </div>
    </OverlayPanel>
</template>

<script setup lang="ts">
import { ref } from 'vue';

interface Props {
    label?: string;
    textLabel?: string;
    textPlaceholder?: string;
    urlLabel?: string;
    urlPlaceholder?: string;
    cancelLabel?: string;
    confirmLabel?: string;
}

interface Emits {
    (e: 'confirm', data: { text: string; url: string }): void;
    (e: 'cancel'): void;
    (e: 'hide'): void;
}

const props = withDefaults(defineProps<Props>(), {
    label: '',
    textLabel: 'Текст ссылки',
    textPlaceholder: 'Название ссылки',
    urlLabel: 'URL адрес',
    urlPlaceholder: 'Ссылка',
    cancelLabel: 'Отмена',
    confirmLabel: 'Добавить'
});

const emit = defineEmits<Emits>();

const overlayPanel = ref();
const textValue = ref('');
const urlValue = ref('');

const show = (event: Event) => {
    overlayPanel.value?.show(event);
};

const hide = () => {
    overlayPanel.value?.hide();
};

const handleConfirm = () => {
    if (urlValue.value) {
        emit('confirm', {
            text: urlValue.value, // Use URL as text since name field is removed
            url: urlValue.value
        });
        
        // Reset form
        textValue.value = '';
        urlValue.value = '';
        hide();
    }
};

const handleCancel = () => {
    emit('cancel');
    textValue.value = '';
    urlValue.value = '';
    hide();
};

const handleHide = () => {
    emit('hide');
};

// Expose methods
defineExpose({
    show,
    hide
});
</script>
