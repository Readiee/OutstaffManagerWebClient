import { ref, onMounted } from 'vue';

const isDark = ref(false);

export function useTheme() {
    
    const initTheme = () => {
        if (typeof window === 'undefined') return;

        const storedTheme = localStorage.getItem('theme');
        if (storedTheme) {
            isDark.value = storedTheme === 'dark';
        } else {
            isDark.value = window.matchMedia('(prefers-color-scheme: dark)').matches;
        }
        applyTheme();
    };

    const applyTheme = () => {
        if (typeof window === 'undefined') return;
        
        const html = document.documentElement;
        if (isDark.value) {
            html.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            html.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    };

    const toggleTheme = () => {
        isDark.value = !isDark.value;
        applyTheme();
    };

    onMounted(() => {
        initTheme();
    });

    return {
        isDark,
        toggleTheme
    };
}
