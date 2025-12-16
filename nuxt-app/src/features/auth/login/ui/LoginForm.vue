<script setup lang="ts">
import { ref } from 'vue';
import { useSessionStore } from '@entities/session';
import { useToast } from 'primevue/usetoast';

const sessionStore = useSessionStore();

const username = ref('');
const password = ref('');
const loading = ref(false);

const toast = useToast();

const handleLogin = async () => {
  loading.value = true;
  
  try {
    await sessionStore.login({
      username: username.value,
      password: password.value
    });
  } catch (error) {
    toast.add({
      severity: 'error',
      summary: 'Ошибка',
      detail: 'Неверное имя пользователя или пароль',
      life: 3000
    });
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <Toast />

  <div class="w-full max-w-md">
    <Form @submit="handleLogin" class="flex flex-col gap-4">
      <div class="flex flex-col gap-2">
        <label for="username" class="text-sm font-medium text-surface-700 dark:text-surface-200">
          Имя пользователя
        </label>
        <InputText 
          id="username" 
          v-model="username" 
          placeholder="Имя пользователя" 
          class="w-full"
          :disabled="loading"
        />
      </div>
      
      <div class="flex flex-col gap-2">
        <label for="password" class="text-sm font-medium text-surface-700 dark:text-surface-200">
          Пароль
        </label>
        <Password 
          id="password" 
          v-model="password" 
          placeholder="Пароль" 
          class="w-full"
          :feedback="false"
          toggleMask
          :disabled="loading"
          inputClass="w-full"
        />
      </div>

      <Button 
        type="submit" 
        label="Войти" 
        :loading="loading"
        class="w-full mt-2"
      />
    </Form>
  </div>
</template>
