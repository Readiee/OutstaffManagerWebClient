<script setup lang="ts">
import LoginForm from '@features/auth/login/ui/LoginForm.vue';
import TheLogo from '@shared/ui/TheLogo.vue';
</script>

<template>
  <div class="flex flex-col items-center gap-8 p-8 bg-surface-0 dark:bg-surface-900 rounded-xl shadow-lg border border-surface-200 dark:border-surface-700 w-full max-w-md">
    <div class="flex flex-col items-center gap-2">
      <TheLogo size="medium " />
      <h1 class="text-2xl font-semibold text-surface-900 dark:text-surface-0">
        Вход в систему
      </h1>
    </div>
    
    <LoginForm />
  </div>
</template>
