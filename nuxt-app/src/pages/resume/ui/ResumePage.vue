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
import {ResumeCard, exportElementToPdf, exportResumeToDocx} from '@entities/resume';
import {getEmployeeById} from '@entities/employee/api';
import {getCandidateById} from '@entities/candidate';
import {getEmployeeEducation} from '@entities/education/api';
import {getEmployeeWorkExperience} from '@entities/work-experience/api';
import {getEmployeeCertifications} from '@entities/certification/api';

const route = useRoute();
const router = useRouter();
const session = useSessionStore();

const companyId = computed(() => Number(route.params.companyId));
const projectId = computed(() => Number(route.params.projectId));
const roleId = computed(() => Number(route.params.roleId));

const origEmployeeId = computed(() => (route.query.origEmployeeId ? Number(route.query.origEmployeeId) : 1));
const employeeId = computed(() => Number(route.params.employeeId));

const mode = ref<'edit' | 'preview'>('edit');
const loading = ref(true);

// Resumes for preview
const realResume = ref();
const fakeResume = ref();

const isManager = computed(() => session.user?.role === ROLES.MANAGER);
const isClient = computed(() => session.user?.role === ROLES.COMPANY);
const isEmployee = computed(() => session.user?.role === ROLES.EMPLOYEE);

const getResumeDetailed = async (empId: number, isCandidate = false) => {
    try {
        const [person, edu, work, certs] = await Promise.all([
            isCandidate ? getCandidateById(roleId.value, empId) : getEmployeeById(empId),
            getEmployeeEducation(empId),
            getEmployeeWorkExperience(empId),
            getEmployeeCertifications(empId)
        ]);

        if (!person) return null;

        // Infer title from last job
        const lastJob = work && work.length > 0 ? work.sort((a,b) => Number(b.startDate) - Number(a.startDate))[0] : null;
        const title = lastJob ? lastJob.jobTitle : 'Специалист';

        return {
            title,
            name: person.name,
            avatar: person.avatar?.startsWith('http') ? person.avatar : 'https://i.sstatic.net/SE2cv.jpg',
            email: 'employee@company.com', // TODO: API: not supported now
            location: 'Санкт-Петербург',// TODO: API: not supported now
            summary: 'Опытный специалист с широким стеком технологий.',// TODO: API: not supported now
            skills: person.skills || [],
            education: edu || [],
            work: work || [],
            certifications: certs || [],
            createdAt: new Date().toISOString()
        };
    } catch (e) {
        console.error(e);
        return null;
    }
};

const loadResumes = async () => {
    loading.value = true;
    try {
        realResume.value = await getResumeDetailed(origEmployeeId.value, false);
        fakeResume.value = await getResumeDetailed(employeeId.value, true);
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

watch([origEmployeeId, employeeId], () => loadResumes());

// PDF export helpers
const realCard = ref();
const fakeCard = ref();
const realResumeFileName = computed(() => `Резюме - ${realResume.value?.name || 'Сотрудник'}`);
const fakeResumeFileName = computed(() => `Резюме - ${fakeResume.value?.name || 'Сотрудник'}`);
const exportReal = () => realCard.value?.root && exportElementToPdf(realCard.value.root, `${realResumeFileName.value}.pdf`);
const exportFake = () => fakeCard.value?.root && exportElementToPdf(fakeCard.value.root, `${fakeResumeFileName.value}.pdf`);

const exportDocx = async (empId: number, fileName: string) => {
    try {
        const blob = await exportResumeToDocx(empId);
        const url = window.URL.createObjectURL(blob as Blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${fileName}.docx`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
    } catch (e) {
        console.error('Failed to export DOCX:', e);
    }
};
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
                            <div class="flex gap-2" v-if="mode === 'preview'">
                                <Button icon="pi pi-download" label="PDF" size="small"
                                        @click="exportReal"/>
                                <Button icon="pi pi-file-word" label="Word" size="small" outlined
                                        @click="exportDocx(origEmployeeId, realResumeFileName)"/>
                            </div>
                        </div>

                        <template v-if="mode === 'edit'">
                            <ProfileViewPanel :employee-id="origEmployeeId"/>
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
                            <div class="flex gap-2" v-if="mode === 'preview'">
                                <Button icon="pi pi-download" label="PDF" size="small"
                                        @click="exportFake"/>
                                <Button icon="pi pi-file-word" label="Word" size="small" outlined
                                        @click="exportDocx(employeeId, fakeResumeFileName)"/>
                            </div>
                        </div>

                        <template v-if="mode === 'edit'">
                            <ProfileEditPanel :employee-id="employeeId" @update="loadResumes"/>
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
                        <h2 class="text-xl font-semibold">Резюме</h2>
                        <h2 class="text-xl font-semibold">Резюме</h2>
                        <div class="flex gap-2">
                            <Button icon="pi pi-download" label="PDF" size="small" @click="exportFake"/>
                            <Button icon="pi pi-file-word" label="Word" size="small" outlined
                                    @click="exportDocx(employeeId, fakeResumeFileName)"/>
                        </div>
                    </div>
                    <ResumeCard ref="fakeCard" :resume="fakeResume"/>
                </div>
            </template>
        </template>
    </div>
</template>
