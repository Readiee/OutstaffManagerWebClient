<script setup lang="ts">
import { User } from '@entities/session'

defineProps<{
  user: User | null
}>();
</script>

<template>
  <div class="flex flex-row gap-2 items-center" v-if="user">
    <Avatar :image="user.avatar" :label="user.avatar ? undefined : user.name.charAt(0)" class="" size="large" shape="circle" />
    <div class="flex flex-col text-left">
      <span class="font-bold text-sm">{{ user.name }}</span>
      <span class="font-regular text-xs text-surface-500 dark:text-surface-400">{{ user.role }}</span>
    </div>
  </div>
</template>

<style scoped>

</style>