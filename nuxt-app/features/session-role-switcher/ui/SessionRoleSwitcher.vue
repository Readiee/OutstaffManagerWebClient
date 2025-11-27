<script setup lang="ts">
import { useSessionStore, type Role } from '@entities/session';

const sessionStore = useSessionStore();

const switchRole = (role: Role) => {
  sessionStore.switchRole(role);
};
</script>

<template>
    <div class="flex flex-col gap-2 justify-center px-2">
      <Button 
        :label="`Manager View`" 
        icon="pi pi-refresh" 
        severity="secondary" 
        outlined 
        @click="switchRole('Менеджер')"
      />
      <Button 
        :label="`Employee View`" 
        icon="pi pi-refresh" 
        severity="secondary" 
        outlined 
        @click="switchRole('Сотрудник')"
      />
      <Button 
        :label="`Company View`" 
        icon="pi pi-refresh" 
        severity="secondary" 
        outlined 
        @click="switchRole('Компания')"
      />
    </div>
</template>
