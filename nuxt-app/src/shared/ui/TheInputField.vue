<script setup lang="ts">

const props = defineProps<{
    defaultValue: String,
    disabled?: Boolean,
}>();

</script>

<template>
    <InputText
        unstyled
        :value="props.defaultValue"
        class="outline-0 border-b-2 disabled:border-transparent inline-block"
        :disabled="props.disabled ?? false"
    />
</template>

<style scoped>

</style>