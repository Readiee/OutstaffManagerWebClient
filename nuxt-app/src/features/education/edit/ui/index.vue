<script setup lang="ts">
import { ref } from 'vue';
import type { Education } from '@entities/education';
import LinkDropdown from '@shared/ui/LinkDropdown.vue';
import TheInputField from '@shared/ui/TheInputField.vue';

interface Props {
    education: Education;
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
                class="text-base font-semibold text-surface-900 dark:text-surface-0 grow shrink" 
                :defaultValue="education.degree + ' in ' + education.field" 
            />
            <TheInputField 
                class="text-xs text-surface-600 dark:text-surface-400 shrink-0 ml-4 w-24" 
                :defaultValue="education.startDate + ' - ' + (education.currentEducation ? 'Сейчас' : education.endDate)"
            />
        </div>
        <div class="text-sm text-surface-600 dark:text-surface-400 mb-1">
            <TheInputField 
                class="text-sm w-full" 
                :defaultValue="education.institution + ' | ' + education.location" 
            />
        </div>
        <div class="flex justify-between items-center mb-3">
            <TheInputField 
                v-if="education.grade"
                class="text-xs text-surface-600 dark:text-surface-400 w-20" 
                :defaultValue="education.grade"
            />
            <!-- Link button -->
            <button
                ref="linkButtonRef"
                @click="showLinkDropdown"
                class="inline-flex items-center gap-1 font-medium bg-transparent border-none cursor-pointer"
                style="color: #3b82f6;"
            >
                <i class="pi pi-paperclip" />
                <span class="text-sm">
                    Добавить ссылку
                </span>
            </button>
        </div>
        <Textarea 
            v-if="education.description"
            :value="education.description"
            class="text-xs text-surface-700 dark:text-surface-300 w-full mb-3"
            rows="3"
            placeholder="Описание образования..."
        />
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