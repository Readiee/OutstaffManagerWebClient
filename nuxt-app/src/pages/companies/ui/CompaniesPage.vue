<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { CompanyRow, type Company, getCompanies } from '@entities/company';

const companies = ref<Company[]>([]);

onMounted(async () => {
    companies.value = await getCompanies();
});

const handleNavigate = (id: string) => {
    const path = '/companies/' + id + '/projects';
    navigateTo(path);
};
</script>

<template>
  <div class="p-4">
    <SectionHeader title="Компании">
      <template #end>
          <!-- TODO: CompanyFilters -->
      </template>
    </SectionHeader>
    <div class="flex flex-col">
    <CompanyRow @click="handleNavigate(company.id)" v-for="company in companies" :key="company.id" :company="company" />
    </div>
  </div>
</template>
  