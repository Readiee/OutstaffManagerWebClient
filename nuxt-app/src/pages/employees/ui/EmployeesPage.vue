<script setup lang="ts">
import { EmployeeRow, useEmployees } from '@entities/employee';
import { onMounted } from 'vue';

const { employees, fetchEmployees } = useEmployees();

onMounted(async () => {
    await fetchEmployees();
});
</script>

<template>
  <div class="p-4">
    <SectionHeader title="Сотрудники">
      <template #end>
          <!-- TODO: EmployeeFilters -->
      </template>
    </SectionHeader>
    <div class="flex flex-col rounded-2xl">
      <EmployeeRow v-for="employee in employees" :key="employee.id" :employee="employee" />
    </div>
  </div>
</template>
