<script setup lang="ts">
import { EmployeeRow, type Employee, getEmployees } from '@entities/employee';
import { ref, onMounted } from 'vue';

const employees = ref<Employee[]>([]);

onMounted(async () => {
    employees.value = await getEmployees();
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
