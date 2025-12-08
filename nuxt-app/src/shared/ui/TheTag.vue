<script setup lang="ts">
import { computed } from 'vue';

type TagSeverity = 'secondary' | 'info' | 'success' | 'warn' | 'danger' | 'contrast';
type TagSize = 'small' | 'normal' | 'large';

const props = withDefaults(defineProps<{
  value: string;
  severity?: TagSeverity;
  size?: TagSize;
}>(), {
  size: 'normal'
});

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'small':
      return {
        root: 'px-2 py-0.5',
        label: 'text-xs'
      };
    case 'large':
      return {
        root: 'px-3 py-1.5',
        label: 'text-base'
      };
    default: // normal
      return {
        root: 'px-2.5 py-1',
        label: 'text-sm'
      };
  }
});
</script>

<template>
  <Tag 
    :value="value" 
    :severity="severity" 
    rounded 
    :pt="{ 
      root: { class: sizeClasses.root },
      label: { class: ['font-medium', sizeClasses.label] } 
    }"
  />
</template>
