<script setup lang="ts">
const props = defineProps<{
  modelValue: string;
  options: { label: string; value: string }[];
}>();
const emit = defineEmits<{ (e: 'update:modelValue', value: string): void }>();
const setValue = (v: string) => emit('update:modelValue', v);
</script>

<template>
  <div class="inline-flex gap-2">
    <Button
      v-for="opt in options"
      :key="opt.value"
      :outlined="props.modelValue !== opt.value"
      :severity="props.modelValue === opt.value ? 'primary' : 'secondary'"
      size="small"
      @click="setValue(opt.value)"
    >{{ opt.label }}</Button>
  </div>
</template>
