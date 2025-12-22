<script setup lang="ts">
import { UserItem, useSessionStore } from "@entities/session";
import { useTheme } from "@features/color-theme-switcher";
import { ROLES } from "@shared";    
import { storeToRefs } from "pinia";
import { ref, computed } from "vue";

const sessionStore = useSessionStore();
const { user } = storeToRefs(sessionStore);

const userMenu = ref();
const notificationsMenu = ref();

const toggleUserMenu = (event: Event) => {
    userMenu.value.toggle(event);
};

const toggleNotificationsMenu = (event: Event) => {
    notificationsMenu.value.toggle(event);
};

const userMenuItems = ref([
    {
        label: 'Профиль',
        icon: 'pi pi-user',
        command: () => {
            navigateTo('/profile');
        }
    },
    {
        separator: true
    },
    {
        label: 'Выйти',
        icon: 'pi pi-sign-out',
        command: () => {
            sessionStore.logout();
        }
    }
]);

const topItems = computed(() => {
    const role = user.value?.role;
    const items = [
        {
            label: 'Главная',
            icon: 'pi pi-home',
            to: '/'
        },
        {
            label: 'Проекты',
            icon: 'pi pi-objects-column',
            to: '/projects'
        }
    ];

    if (role === ROLES.MANAGER) {
        items.push({
            label: 'Компании',
            icon: 'pi pi-building',
            to: '/companies'
        })
        items.push({
            label: 'Сотрудники',
            icon: 'pi pi-users',
            to: '/employees'
        });
    }
    
    return items;
});

const { isDark, toggleTheme } = useTheme();

const bottomItems = computed(() => [
    {
        label: 'Уведомления',
        icon: 'pi pi-bell',
        command: toggleNotificationsMenu,
        badge: 2
    },
    {
        label: isDark.value ? 'Светлая тема' : 'Темная тема',
        icon: isDark.value ? 'pi pi-sun' : 'pi pi-moon',
        command: toggleTheme
    }
]);
</script>

<template>
  <Menu 
    :model="topItems" 
    :pt="{ list: { class: 'flex-1' } }"
    class="w-full md:w-60 h-screen flex flex-col rounded-none! border-0! border-r!">
    <!-- Logo -->
    <template #start>
        <span class="inline-flex items-center gap-1 px-2 py-2">
            <TheLogo></TheLogo>
        </span>
    </template>
    
    <!-- Menu items -->
    <template #item="{ item, props }">
        <!-- Menu item with link -->
        <router-link v-if="item.to" v-slot="{ href, navigate }" :to="item.to" custom>
            <a v-ripple :href="href" v-bind="props.action" @click="navigate" class="flex items-center">
                <span :class="item.icon" />
                <span class="ml-2">{{ item.label }}</span>
            </a>
        </router-link>
    </template>
    
    <!-- Bottom menu -->
    <template #end>
        <div class="mt-auto flex flex-col gap-0 p-2">
            <a 
                v-for="item in bottomItems" 
                :key="item.label" 
                v-ripple 
                class="flex items-center p-3 cursor-pointer hover:bg-surface-100 dark:hover:bg-surface-800 rounded-md transition-colors duration-200" 
                @click="item.command">
                    <span :class="item.icon" />
                    <span class="ml-4">{{ item.label }}</span>
            </a>
            
            <button @click="toggleUserMenu" v-ripple class="relative overflow-hidden w-full border-0 bg-transparent flex items-start p-2 pl-2 hover:bg-surface-100 dark:hover:bg-surface-800 rounded-md cursor-pointer transition-colors duration-200 mt-2">
                <UserItem :user="user"></UserItem>
            </button>
        </div>
        
        <Popover :pt="{ content: { class: 'p-2!' } }" ref="userMenu" class="w-60">
            <Menu :model="userMenuItems" class="w-full border-none! p-0! m-0!" />
        </Popover>

        <Popover ref="notificationsMenu" class="w-60">
            <div class="p-4 text-center" >
                <span class="text-sm text-surface-500 dark:text-surface-400">Нет новых уведомлений</span>
            </div>
        </Popover>
    </template>
</Menu>
</template>

<style scoped>

</style>