<script setup lang="ts">
import {EmployeeRow, useEmployees} from '@entities/employee';
import {onMounted} from 'vue';
import {navigateTo} from 'nuxt/app';

const {employees, fetchEmployees} = useEmployees();

const openEmployee = (id: number) => {
    console.log('Navigating to employee:', id);
    navigateTo(`/employees/${id}`);
};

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
            <div v-for="employee in employees" :key="employee.id" @click="openEmployee(employee.id)">
                <EmployeeRow :employee="employee"/>
            </div>
        </div>
    </div>
</template>
