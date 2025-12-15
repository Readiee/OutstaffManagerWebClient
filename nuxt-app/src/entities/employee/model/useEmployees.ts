import { ref } from 'vue';
import { getEmployees, type GetEmployeesParams } from '../api';
import type { Employee } from './types';

export function useEmployees() {
    const employees = ref<Employee[]>([]);
    const loading = ref(false);
    const error = ref<unknown>(null);

    const fetchEmployees = async (params: GetEmployeesParams = {}) => {
        loading.value = true;
        error.value = null;
        try {
            employees.value = await getEmployees(params);
        } catch (e) {
            error.value = e;
            console.error('Failed to fetch employees:', e);
        } finally {
            loading.value = false;
        }
    };

    return {
        employees,
        loading,
        error,
        fetchEmployees
    };
}
