<script setup lang="ts">
import { type User } from '@entities/session'

defineProps<{
  user: User | null
}>();
</script>

<template>
  <div v-if="user">
    <TheAvatarWithText 
      :image="user.avatar" 
      :name="user.name" 
      :description="user.role" 
    />
  </div>
</template>