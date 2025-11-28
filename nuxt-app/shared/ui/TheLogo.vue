<template>
  <OmLogoExtended class="the-logo" :style="logoWidthStyle" />
</template>

<script setup>
import { computed } from "vue";
import OmLogoExtended from "@assets/svg/om_logo_extended.svg?component";

const props = defineProps({
  size: {
    type: String,
    default: "medium",
    validator: (value) =>
      ["xsmall", "small", "medium", "large", "xlarge"].includes(value),
  },
});

const sizeMap = {
  xsmall: "64px",
  small: "96px",
  medium: "144px",
  large: "192px",
  xlarge: "256px",
};

const logoWidthStyle = computed(() => ({
  width: sizeMap[props.size],
}));
</script>

<style scoped>
.the-logo {
  fill: var(--p-primary-color);
  padding: 0.25rem;
}
</style>