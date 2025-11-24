<script setup lang="ts">
import { useRoute } from 'nuxt/app';
import { ref, computed } from 'vue';

const route = useRoute();

const home = ref({
    // icon: 'pi pi-home',
    label: 'Главная',
    route: '/'
});

const breadcrumbItems = computed(() => {
    const path = route?.path;
    if (!path) return [];
    
    const parts = path.split('/').filter(Boolean);
    
    return parts.map((part: string, index: number) => {
        const to = '/' + parts.slice(0, index + 1).join('/');
        let label = part;

        // Simple mapping for demo purposes. 
        // In a real app, this might come from route meta or a translation file.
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
        }

        return {
            label: label.charAt(0).toUpperCase() + label.slice(1),
            route: to
        };
    });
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
