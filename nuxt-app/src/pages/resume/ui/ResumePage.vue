<script setup lang="ts">
import {computed, onMounted, ref, watch} from 'vue';
import {useRoute, useRouter} from 'nuxt/app';
import {useSessionStore} from '@entities/session';
import {ROLES} from '@shared';

// Edit widgets (manager-only)
import {ProfileViewPanel} from '@widgets/profile-view-panel';
import {ProfileEditPanel} from '@widgets/profile-edit-panel';
import ResumeModeSwitch from './components/ResumeModeSwitch.vue';

// Preview entity and pdf export
import {ResumeCard, exportElementToPdf} from '@entities/resume';
import {getResumeMock} from '@entities/resume/api/mock';

const route = useRoute();
const router = useRouter();
const session = useSessionStore();

const companyId = computed(() => Number(route.params.companyId));
const projectId = computed(() => Number(route.params.projectId));
const roleId = computed(() => (route.query.role ? Number(route.query.role) : null));

const realEmployeeId = computed(() => (route.query.employee ? Number(route.query.employee) : 1));
const fakeEmployeeId = computed(() => (route.query.fake ? Number(route.query.fake) : 1));

const mode = ref<'edit' | 'preview'>('edit');
const loading = ref(true);

// Resumes for preview
const realResume = ref();
const fakeResume = ref();

const isManager = computed(() => session.user?.role === ROLES.MANAGER);
const isClient = computed(() => session.user?.role === ROLES.COMPANY);
const isEmployee = computed(() => session.user?.role === ROLES.EMPLOYEE);

const loadResumes = async () => {
    loading.value = true;
    try {
        realResume.value = await getResumeMock(realEmployeeId.value);
        fakeResume.value = await getResumeMock(fakeEmployeeId.value);
    } finally {
        loading.value = false;
    }
};

onMounted(async () => {
    if (!session.isAuthenticated) {
        await session.initAuth();
    }
    if (isEmployee.value) {
        router.replace('/');
        return;
    }
    await loadResumes();
});

watch([realEmployeeId, fakeEmployeeId], () => loadResumes());

// PDF export helpers
const realCard = ref();
const fakeCard = ref();
const exportReal = () => realCard.value?.root && exportElementToPdf(realCard.value.root, 'resume-original.pdf');
const exportFake = () => fakeCard.value?.root && exportElementToPdf(fakeCard.value.root, 'resume-updated.pdf');
</script>

<template>
    <div class="container mx-auto p-6 space-y-6">
        <div v-if="loading" class="flex items-center justify-center h-40">
            <ProgressSpinner/>
        </div>

        <template v-else>
            <!-- Manager view: switch + two columns -->
            <template v-if="isManager">
                <div class="flex justify-between items-center">
                    <ResumeModeSwitch v-model="mode"/>
                </div>

                <div class="grid grid-cols-1 gap-6 xl:grid-cols-2">
                    <!-- Left column -->
                    <div class="rounded-md border border-surface-200 dark:border-surface-700 p-4">
                        <div class="mb-4 flex items-center justify-between">
                            <div>
                                <h2 class="text-xl font-semibold">Оригинальное резюме</h2>
                                <p class="text-xs text-surface-500">С исходными данными сотрудника</p>
                            </div>
                            <Button v-if="mode === 'preview'" icon="pi pi-download" label="Сохранить PDF" size="small"
                                    @click="exportReal"/>
                        </div>

                        <template v-if="mode === 'edit'">
                            <ProfileViewPanel :employee-id="realEmployeeId"/>
                        </template>
                        <template v-else>
                            <ResumeCard ref="realCard" :resume="realResume"/>
                        </template>
                    </div>

                    <!-- Right column -->
                    <div class="rounded-md border border-surface-200 dark:border-surface-700 p-4">
                        <div class="mb-4 flex items-center justify-between">
                            <div>
                                <h2 class="text-xl font-semibold">Скорректированное резюме</h2>
                                <p class="text-xs text-surface-500">С учетом изменений</p>
                            </div>
                            <Button v-if="mode === 'preview'" icon="pi pi-download" label="Сохранить PDF" size="small"
                                    @click="exportFake"/>
                        </div>

                        <template v-if="mode === 'edit'">
                            <ProfileEditPanel :employee-id="fakeEmployeeId"/>
                        </template>
                        <template v-else>
                            <ResumeCard ref="fakeCard" :resume="fakeResume"/>
                        </template>
                    </div>
                </div>
            </template>

            <!-- Client view: only fake resume, no switch -->
            <template v-else-if="isClient">
                <div class="rounded-md border border-surface-200 dark:border-surface-700 bg-surface-0 p-4">
                    <div class="mb-4 flex items-center justify-between">
                        <h2 class="text-xl font-semibold">Скорректированное резюме</h2>
                        <Button icon="pi pi-download" label="Сохранить PDF" size="small" @click="exportFake"/>
                    </div>
                    <ResumeCard ref="fakeCard" :resume="fakeResume"/>
                </div>
            </template>
        </template>
    </div>
</template>
