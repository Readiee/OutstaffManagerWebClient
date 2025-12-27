<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  image?: string;
  name: string;
  description?: string;
  avatarSize?: 'small' | 'large' | 'xlarge';
  tag?: string;
  tagSeverity?: 'success' | 'info' | 'warn' | 'danger';
}>();

const initial = computed(() => {
  return props.name ? props.name.charAt(0).toUpperCase() : '';
});

const avatarUrl = computed(() => {
  if (!props.image || props.image === '' || !props.image.startsWith('http')) return 'https://i.sstatic.net/SE2cv.jpg';
  return props.image;
});
</script>

<template>
  <div class="flex flex-row gap-3 items-center">
    <Avatar 
      :image="avatarUrl" 
      :label="!avatarUrl ? initial : undefined" 
      :size="avatarSize || 'large'"
      shape="circle"
      class="shrink-0"
    />
    <div class="flex flex-col text-left overflow-hidden">
      <slot name="name">
        <span class="font-semibold text-sm truncate">{{ name }}</span>
        <slot name="tags">
<TheTag v-if="tag" :value="tag" :severity="tagSeverity" size="small" />
        </slot>
      </slot>
      <slot name="content"> 
      </slot>
      <slot name="description">
        <span v-if="description" class="font-regular text-sm text-surface-500 dark:text-surface-400 truncate">
          {{ description }}
        </span>
      </slot>
    </div>
  </div>
</template>
