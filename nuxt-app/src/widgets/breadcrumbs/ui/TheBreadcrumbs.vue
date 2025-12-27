<script setup lang="ts">
import { useRoute } from 'nuxt/app';
import { ref, computed, watch } from 'vue';
import { getCompanyById } from '@entities/company';
import { getProjectById } from '@entities/project';
import { getEmployeeById } from '@entities/employee';
import { getProjectRoles } from '@entities/project-role';
import { getCandidateById } from '@entities/candidate';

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
    
    // Companies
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

    // Projects
    const projectsIndex = parts.indexOf('projects');
    let currentProjectId: number | null = null;
    
    if (projectsIndex !== -1 && parts[projectsIndex + 1]) {
        const pId = Number(parts[projectsIndex + 1]);
        if (!isNaN(pId)) {
            currentProjectId = pId;
            const project = await getProjectById(pId);
            projectName.value = project?.title || null;
        }
    } else {
        const projectIdFromQuery = route.query.project;
        if (projectIdFromQuery) {
            currentProjectId = Number(projectIdFromQuery);
            const project = await getProjectById(currentProjectId);
            projectName.value = project?.title || null;
        } else {
            projectName.value = null;
        }
    }

    // Roles: Resolve name from path /roles/:id or query ?role=:id
    roleName.value = null;
    const rolesIndex = parts.indexOf('roles');
    let roleId: number | null = null;
    
    if (rolesIndex !== -1 && parts[rolesIndex + 1]) {
        const rId = Number(parts[rolesIndex + 1]);
        if (!isNaN(rId)) roleId = rId;
    }
    if (!roleId && route.query.role) {
        roleId = Number(route.query.role);
    }

    if (roleId && currentProjectId) {
        try {
            const roles = await getProjectRoles(currentProjectId);
            const role = roles.find(r => r.id === roleId);
            roleName.value = role?.name || null;
        } catch {}
    }

    // Employees / Candidates: Resolve name from path /candidates/:id or query ?employee=:id
    employeeName.value = null;
    const candidatesIndex = parts.indexOf('candidates');
    let currentCandidateId: number | null = null;
    let currentEmployeeId: number | null = null;
    
    if (candidatesIndex !== -1 && parts[candidatesIndex + 1]) {
        const id = Number(parts[candidatesIndex + 1]);
        if (!isNaN(id)) currentCandidateId = id;
    }
    if (!currentCandidateId && route.query.employee) {
        const id = Number(route.query.employee);
        if (!isNaN(id)) currentEmployeeId = id;
    }

    if (currentCandidateId) {
        if (roleId) {
            const candidate = await getCandidateById(roleId, currentCandidateId);
            employeeName.value = candidate?.name || null;
        } else {
            const employee = await getEmployeeById(currentCandidateId);
            employeeName.value = employee?.name || null;
        }
    } else if (currentEmployeeId) {
        const employee = await getEmployeeById(currentEmployeeId);
        employeeName.value = employee?.name || null;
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
            to = '/' + parts.slice(0, i + 1).join('/') + '/projects';
        } else if (parts[i - 1] === 'projects' && !isNaN(Number(part))) {
            if (projectName.value) {
                label = projectName.value;
            } else {
                label = `Проект ${part}`;
            }
            // Override route for project to use query parameter
            const projectsPath = '/' + parts.slice(0, i).join('/');
            to = `${projectsPath}?project=${part}`;
        } else if (parts[i - 1] === 'roles' && !isNaN(Number(part))) {
            label = roleName.value || part;
            const rolesPath = '/' + parts.slice(0, i).join('/');
            to = `${rolesPath}?role=${part}`;
        } else if (parts[i - 1] === 'candidates' && !isNaN(Number(part))) {
            label = employeeName.value || part;
            // Redirect to role parent
            if (parts[i - 2] && !isNaN(Number(parts[i - 2]))) {
                const rolesPath = '/' + parts.slice(0, i - 2).join('/');
                to = `${rolesPath}?role=${parts[i - 2]}`;
            }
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
                    // If next part is ID, this is just a category label. Otherwise it might be the specific role view from legacy query params
                    if (parts[i + 1] && !isNaN(Number(parts[i + 1]))) {
                        label = 'Роли';
                    } else {
                        label = roleName.value || 'Роли';
                        // Preserve link but include role query if available
                        if (roleName.value && route.query.role) {
                            to = `${'/' + parts.slice(0, i + 1).join('/')}` + `?role=${route.query.role}`;
                        }
                    }
                    break;
                case 'candidates':
                    label = 'Кандидаты';
                    // Redirect to role parent
                    if (parts[i - 1] && !isNaN(Number(parts[i - 1]))) {
                         const rolesPath = '/' + parts.slice(0, i - 1).join('/');
                         to = `${rolesPath}?role=${parts[i - 1]}`;
                    }
                    break;
                case 'resume':
                    label = 'Резюме';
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
