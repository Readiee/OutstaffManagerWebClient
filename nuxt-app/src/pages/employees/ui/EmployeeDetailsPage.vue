<script setup lang="ts">
import {ref, onMounted, computed} from 'vue';
import {useRoute} from 'nuxt/app';
import {ROLES} from '@shared';
import {getEmployeeById, type Employee} from '@entities/employee';
import {ProfileEditPanel} from '@widgets/profile-edit-panel';
import {ProjectListPanel} from '@widgets/project-list-panel';

const route = useRoute();
const employeeId = computed(() => Number(route.params.employeeId));

const employee = ref<Employee | null>(null);
const mode = ref<'data' | 'projects'>('data');

onMounted(async () => {
    employee.value = await getEmployeeById(employeeId.value);
});
</script>

<template>
    <div class="p-4 space-y-4">
        <SectionHeader :title="employee ? `Сотрудник · ${employee.name}` : 'Сотрудник'">
            <template #actions>
                <ToggleTabs v-model="mode" :options="[
          { label: 'Данные', value: 'data' },
          { label: 'Проекты', value: 'projects' }
        ]"/>
            </template>
        </SectionHeader>

        <div v-if="mode === 'data'"
             class="rounded-2xl border border-surface-200 dark:border-surface-700 p-4">
            <ProfileEditPanel :employee-id="employeeId"/>
        </div>

        <div v-else class="rounded-2xl border border-surface-200 dark:border-surface-700 ">
            <ProjectListPanel :base-query-params="{ employee_id: employeeId }" :user-role="ROLES.MANAGER"
                              :show-create-button="false"/>
        </div>
    </div>
</template>
