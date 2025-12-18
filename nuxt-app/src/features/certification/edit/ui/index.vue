<script setup lang="ts">
import { ref } from 'vue';
import type { Certification } from '@entities/certification';
import LinkDropdown from '@shared/ui/LinkDropdown';
import TheInputField from '@shared/ui/TheInputField.vue';

interface Props {
    certification: Certification;
}

const props = defineProps<Props>();

const linkButtonRef = ref();
const linkDropdownRef = ref();

const showLinkDropdown = (event: Event) => {
    linkDropdownRef.value?.show(event);
};

const handleLinkAdd = (link: { text: string; url: string }) => {
    console.log('Link added:', link);
    // TODO: Handle link addition logic
};

const handleLinkCancel = () => {
    console.log('Link addition cancelled');
};
</script>

<template>
    <div class="border border-surface-200 dark:border-surface-700 rounded-lg p-4 bg-surface-0 dark:bg-surface-800">
        <div class="flex justify-between items-start mb-2">
            <TheInputField
                class="text-base font-semibold text-surface-900 dark:text-surface-0 w-[70%] mr-3"
                :defaultValue="certification.name"
            />
            <!-- Link button -->
            <button
                ref="linkButtonRef"
                @click="showLinkDropdown"
                class="inline-flex items-center gap-1 font-medium bg-transparent border-none cursor-pointer px-3 py-1"
                style="color: #3b82f6;"
            >
                <i class="pi pi-paperclip" />
                <span class="text-sm">
                    Добавить ссылку
                </span>
            </button>
        </div>
        <div class="flex justify-between items-center mb-3">
            <TheInputField
                class="text-sm text-surface-600 dark:text-surface-400 grow"
                :defaultValue="certification.issuer"
            />
            <TheInputField
                class="text-xs text-surface-600 dark:text-surface-400 w-24 ml-4"
                :defaultValue="certification.date"
            />
        </div>
        <div class="flex justify-end">
            <!-- Actions slot -->
            <slot name="actions" />
        </div>

        <!-- Link Dropdown -->
        <LinkDropdown
            ref="linkDropdownRef"
            label="Ссылка на сертификат:"
            @confirm="handleLinkAdd"
            @cancel="handleLinkCancel"
        />
    </div>
</template>
