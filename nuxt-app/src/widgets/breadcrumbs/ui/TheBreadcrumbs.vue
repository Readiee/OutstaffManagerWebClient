<script setup lang="ts">
import { useRoute } from 'nuxt/app';
import { ref, computed, watch } from 'vue';
import { getCompanyById } from '@entities/company';
import { getProjectById } from '@entities/project';
import { getEmployeeById } from '@entities/employee';
import { getProjectRoles } from '@entities/project-role';

const route = useRoute();

const home = ref({
    // icon: 'pi pi-home',
    label: 'Главная',
    route: '/'
});

const companyName = ref<string | null>(null);
const projectName = ref<string | null>(null);
const employeeName = ref<string | null>(null);
const roleName = ref<string | null>(null);

const loadDynamicNames = async () => {
    const path = route?.path || '';
    const parts = path.split('/').filter(Boolean);
    
    const companiesIndex = parts.indexOf('companies');
    if (companiesIndex !== -1 && parts[companiesIndex + 1]) {
        const companyId = Number(parts[companiesIndex + 1]);
        if (!isNaN(companyId)) {
            const company = await getCompanyById(companyId);
            companyName.value = company?.name || null;
        }
    } else {
        companyName.value = null;
    }

    const projectsIndex = parts.indexOf('projects');
    if (projectsIndex !== -1 && parts[projectsIndex + 1]) {
        const pId = Number(parts[projectsIndex + 1]);
        if (!isNaN(pId)) {
            const project = await getProjectById(pId);
            projectName.value = project?.title || null;
        }
    } else {
        const projectIdFromQuery = route.query.project;
        if (projectIdFromQuery) {
            const project = await getProjectById(Number(projectIdFromQuery));
            projectName.value = project?.title || null;
        } else {
            projectName.value = null;
        }
    }

    // Resolve role name when ?role is present
    roleName.value = null;
    const roleIdFromQuery = route.query.role ? Number(route.query.role) : null;
    const projectIdForRoles = projectsIndex !== -1 && parts[projectsIndex + 1]
        ? Number(parts[projectsIndex + 1])
        : route.query.project
            ? Number(route.query.project)
            : null;
    if (roleIdFromQuery && projectIdForRoles) {
        try {
            const roles = await getProjectRoles(projectIdForRoles);
            const role = roles.find(r => r.id === roleIdFromQuery);
            roleName.value = role?.name || null;
        } catch {}
    }

    // For resume page, try to resolve employee name from query ?employee=
    const employeeIdFromQuery = route.query.employee;
    if (employeeIdFromQuery) {
        const employee = await getEmployeeById(Number(employeeIdFromQuery));
        employeeName.value = employee?.name || null;
    } else {
        employeeName.value = null;
    }
};

watch(
    () => [route.path, route.query.project, route.query.role, route.query.employee],
    loadDynamicNames,
    { immediate: true }
);

const breadcrumbItems = computed(() => {
    const path = route?.path;
    if (!path) return [];
    
    const parts = path.split('/').filter(Boolean);
    const items: { label: string; route: string }[] = [];
    
    for (let i = 0; i < parts.length; i++) {
        const part = parts[i]!;
        let to = '/' + parts.slice(0, i + 1).join('/');
        let label: string = part;
        
        if (parts[i - 1] === 'companies' && !isNaN(Number(part))) {
            if (companyName.value) {
                label = companyName.value;
            } else {
                label = `Компания ${part}`;
            }
        } else if (parts[i - 1] === 'projects' && !isNaN(Number(part))) {
            if (projectName.value) {
                label = projectName.value;
            } else {
                label = `Проект ${part}`;
            }
            // Override route for project to use query parameter
            const projectsPath = '/' + parts.slice(0, i).join('/');
            to = `${projectsPath}?project=${part}`;
        } else {
            switch (part) {
                case 'employees':
                    label = 'Сотрудники';
                    break;
                case 'projects':
                    label = 'Проекты';
                    break;
                case 'companies':
                    label = 'Компании';
                    break;
                case 'notifications':
                    label = 'Уведомления';
                    break;
                case 'dashboard':
                    label = 'Главная';
                    break;
                case 'roles':
                    label = roleName.value || 'Роли';
                    // Preserve link but include role query if available
                    if (roleName.value && route.query.role) {
                        to = `${'/' + parts.slice(0, i + 1).join('/')}` + `?role=${route.query.role}`;
                    }
                    break;
                case 'resume':
                    label = employeeName.value ? `Резюме (${employeeName.value})` : 'Резюме';
                    break;
            }
        }
        
        items.push({
            label: label ? label.charAt(0).toUpperCase() + label.slice(1) : part,
            route: to
        });
    }
    
    if (projectName.value && route.query.project) {
        items.push({
            label: projectName.value,
            route: route.fullPath
        });
    }
    
    return items;
});
</script>

<template>
    <Breadcrumb class="w-full h-12 flex items-center" :home="home" :model="breadcrumbItems">
        <template #item="{ item, props }">
            <router-link v-if="item.route" v-slot="{ href, navigate }" :to="item.route" custom>
                <a :href="href" v-bind="props.action" @click="navigate">
                    <!-- <span :class="[item.icon, 'text-color', 'text-sm']" /> -->
                    <span class="text-on-surface font-medium text-sm">{{ item.label }}</span>
                </a>
            </router-link>
        </template>
        <template #separator> / </template>
    </Breadcrumb>
</template>
