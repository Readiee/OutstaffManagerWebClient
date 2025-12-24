<script setup lang="ts">
import {ref, onMounted, watch} from 'vue';
import {useSessionStore} from '@entities/session';

// Entities UI
import {SkillItem, type Skill} from '@entities/skill';
import {WorkExperienceItem, type WorkExperience} from '@entities/work-experience';
import {EducationItem, type Education} from '@entities/education';
import {CertificationItem, type Certification} from '@entities/certification';

// API
import {getEmployeeSkills} from '@entities/skill/api/requests';
import {getEmployeeWorkExperience} from '@entities/work-experience/api/requests';
import {getEmployeeEducation} from '@entities/education/api/requests';
import {getEmployeeCertifications} from '@entities/certification/api/requests';

// Feature Edit UIs
import {WorkExperienceEdit} from '@features/work-experience/edit';
import {EducationEdit} from '@features/education/edit';
import {CertificationEdit} from '@features/certification/edit';

// Feature Delete
import {deleteWorkExperienceFromEmployee} from '@features/work-experience/delete/api';
import {deleteEducationFromEmployee} from '@features/education/delete/api';
import {deleteCertificationFromEmployee} from '@features/certification/delete/api';

// Local widget components (add forms + helpers)
import { AddSkillForm } from '@features/skill/add';
import DeleteEmployeeSkillButton from './components/DeleteEmployeeSkillButton.vue';
import AddWorkExperienceForm from './components/AddWorkExperienceForm.vue';
import AddEducationForm from './components/AddEducationForm.vue';
import AddCertificationForm from './components/AddCertificationForm.vue';

const props = defineProps<{ employeeId?: number }>();
const emit = defineEmits<{ (e: 'update'): void }>();
const sessionStore = useSessionStore();

const employeeId = ref<number>(1);

const skills = ref<Skill[]>([]);
const work = ref<WorkExperience[]>([]);
const educations = ref<Education[]>([]);
const certs = ref<Certification[]>([]);
const loading = ref(false);

const showAddSkillForm = ref(false);
const showAddWorkForm = ref(false);
const showAddEduForm = ref(false);
const showAddCertForm = ref(false);

const loadAll = async () => {
    loading.value = true;
    try {
        const eid = props.employeeId ?? sessionStore.user?.id ?? 1;
        employeeId.value = eid;
        
        // Parallel requests
        const [s, w, e, c] = await Promise.all([
            getEmployeeSkills(eid),
            getEmployeeWorkExperience(eid),
            getEmployeeEducation(eid),
            getEmployeeCertifications(eid)
        ]);
        
        skills.value = s;
        work.value = w;
        educations.value = e;
        certs.value = c;
    } catch (e) {
        console.error('Failed to load profile data', e);
    } finally {
        loading.value = false;
    }
};

const refreshAndNotify = async () => {
    await loadAll();
    emit('update');
};

onMounted(loadAll);

watch(() => props.employeeId, () => {
    loadAll();
});

const handleDeletedWork = async (id: number) => {
    try {
        await deleteWorkExperienceFromEmployee(employeeId.value, id);
        await refreshAndNotify();
    } catch (e) {
        console.error('Failed to delete work experience', e);
    }
};
const handleDeletedEdu = async (id: number) => {
    try {
        await deleteEducationFromEmployee(employeeId.value, id);
        await refreshAndNotify();
    } catch (e) {
        console.error('Failed to delete education', e);
    }
};
const handleDeletedCert = async (id: number) => {
    try {
        await deleteCertificationFromEmployee(employeeId.value, id);
        await refreshAndNotify();
    } catch (e) {
        console.error('Failed to delete certification', e);
    }
};
</script>

<template>
    <div class="flex flex-col gap-6">
        <div v-if="loading" class="flex justify-center py-8">
            <ProgressSpinner/>
        </div>
        <template v-else>
            <!-- Skills -->
            <section>
                <h3 class="text-lg font-semibold mb-3">Технические навыки</h3>
                <div class="flex flex-col gap-2 mb-4">
                    <div class="flex items-center gap-2" v-for="s in skills" :key="s.id">
                        <SkillItem class="flex-1" :skill="s">
                            <template #actions>
                                <DeleteEmployeeSkillButton :employee-id="employeeId" :skill-id="s.id"
                                                           @deleted="refreshAndNotify"/>
                            </template>
                        </SkillItem>
                    </div>
                </div>
                <div class="mt-4">
                    <Button
                        v-if="!showAddSkillForm"
                        label="Добавить навык"
                        icon="pi pi-plus"
                        @click="showAddSkillForm = true"
                    />
                    <AddSkillForm
                        v-else
                        :employeeId="employeeId"
                        @success="refreshAndNotify(); showAddSkillForm = false"
                        @cancel="showAddSkillForm = false"
                    />
                </div>
            </section>

            <!-- Work Experience -->
            <section>
                <h3 class="text-lg font-semibold mb-3">Опыт работы</h3>
                <div class="flex flex-col gap-3 mb-4">
                    <div v-for="we in work" :key="we.id" class="space-y-2">
                        <WorkExperienceEdit :work-experience="we" :employee-id="employeeId">
                            <template #actions>
                                <Button icon="pi pi-trash" severity="danger" text @click="handleDeletedWork(we.id)"/>
                            </template>
                        </WorkExperienceEdit>
                    </div>
                </div>
                <div class="mt-4">
                    <Button
                        v-if="!showAddWorkForm"
                        label="Добавить опыт работы"
                        icon="pi pi-plus"
                        @click="showAddWorkForm = true"
                    />
                    <AddWorkExperienceForm
                        v-else
                        :employee-id="employeeId"
                        @added="refreshAndNotify(); showAddWorkForm = false"
                        @cancel="showAddWorkForm = false"
                    />
                </div>
            </section>

            <!-- Education -->
            <section>
                <h3 class="text-lg font-semibold mb-3">Образование</h3>
                <div class="flex flex-col gap-3 mb-4">
                    <div v-for="e in educations" :key="e.id" class="space-y-2">
                        <EducationEdit :education="e" :employee-id="employeeId">
                            <template #actions>
                                <Button icon="pi pi-trash" severity="danger" text @click="handleDeletedEdu(e.id)"/>
                            </template>
                        </EducationEdit>
                    </div>
                </div>
                <div class="mt-4">
                    <Button
                        v-if="!showAddEduForm"
                        label="Добавить образование"
                        icon="pi pi-plus"
                        @click="showAddEduForm = true"
                    />
                    <AddEducationForm
                        v-else
                        :employee-id="employeeId"
                        @added="refreshAndNotify(); showAddEduForm = false"
                        @cancel="showAddEduForm = false"
                    />
                </div>
            </section>

            <!-- Certifications -->
            <section>
                <h3 class="text-lg font-semibold mb-3">Сертификаты</h3>
                <div class="flex flex-col gap-3 mb-4">
                    <div v-for="c in certs" :key="c.id" class="space-y-2">
                        <CertificationEdit :certification="c" :employee-id="employeeId">
                            <template #actions>
                                <Button icon="pi pi-trash" severity="danger" text @click="handleDeletedCert(c.id)"/>
                            </template>
                        </CertificationEdit>
                    </div>
                </div>
                <div class="mt-4">
                    <Button
                        v-if="!showAddCertForm"
                        label="Добавить сертификат"
                        icon="pi pi-plus"
                        @click="showAddCertForm = true"
                    />
                    <AddCertificationForm
                        v-else
                        :employee-id="employeeId"
                        @added="refreshAndNotify(); showAddCertForm = false"
                        @cancel="showAddCertForm = false"
                    />
                </div>
            </section>
        </template>
    </div>
</template>
