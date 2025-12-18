<script setup lang="ts">
import { ProfileViewPanel } from '@widgets/profile-view-panel';
import { ProfileEditPanel } from '@widgets/profile-edit-panel';
</script>

<template>
  <div class="container mx-auto p-6 space-y-10">
    <section>
      <h1 class="text-3xl font-bold mb-6">Profile View Panel (Read‑only)</h1>
      <ProfileViewPanel />
    </section>

    <section>
      <h1 class="text-3xl font-bold mb-6">Profile Edit Panel (Full CRUD)</h1>
      <ProfileEditPanel />
    </section>
  </div>
</template>
