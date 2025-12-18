<script setup lang="ts">
import {ref, onMounted, watch} from 'vue';
import {useSessionStore} from '@entities/session';

// Entities UI
import {SkillItem, type Skill} from '@entities/skill';
import {WorkExperienceItem, type WorkExperience} from '@entities/work-experience';
import {EducationItem, type Education} from '@entities/education';
import {CertificationItem, type Certification} from '@entities/certification';

// Entity mock sources (TODO: replace with real API calls)
import {getEmployeeSkillsMock} from '@entities/skill/api/mock-data';
import {mapSkill} from '@entities/skill/api/mappers';
import {mockWorkExperiences, mapWorkExperience} from '@entities/work-experience/api';
import {mockEducation, mapEducation} from '@entities/education/api';
import {mockCertifications, mapCertification} from '@entities/certification/api';

// Feature Edit UIs
import {WorkExperienceEdit} from '@features/work-experience/edit';
import {EducationEdit} from '@features/education/edit';
import {CertificationEdit} from '@features/certification/edit';

// Feature Delete mocks (TODO: swap to real API)
import {deleteWorkExperienceFromEmployee} from '@features/work-experience/delete/api/mock';
import {deleteEducationFromEmployee} from '@features/education/delete/api/mock';
import {deleteCertificationFromEmployee} from '@features/certification/delete/api/mock';

// Local widget components (add forms + helpers)
import AddEmployeeSkillForm from './components/AddEmployeeSkillForm.vue';
import DeleteEmployeeSkillButton from './components/DeleteEmployeeSkillButton.vue';
import AddWorkExperienceForm from './components/AddWorkExperienceForm.vue';
import AddEducationForm from './components/AddEducationForm.vue';
import AddCertificationForm from './components/AddCertificationForm.vue';

const props = defineProps<{ employeeId?: number }>();
const sessionStore = useSessionStore();

const employeeId = ref<number>(1);

const skills = ref<Skill[]>([]);
const work = ref<WorkExperience[]>([]);
const educations = ref<Education[]>([]);
const certs = ref<Certification[]>([]);
const loading = ref(false);

const loadAll = async () => {
    loading.value = true;
    try {
        const eid = props.employeeId ?? sessionStore.user?.id ?? 1;
        employeeId.value = eid;
        skills.value = getEmployeeSkillsMock(eid).map(mapSkill);
        work.value = mockWorkExperiences.map(mapWorkExperience);
        educations.value = mockEducation.map(mapEducation);
        certs.value = mockCertifications.map(mapCertification);
    } finally {
        loading.value = false;
    }
};

onMounted(loadAll);

watch(() => props.employeeId, () => {
    loadAll();
});

const handleDeletedWork = async (id: number) => {
    await deleteWorkExperienceFromEmployee(employeeId.value, id);
    await loadAll();
};
const handleDeletedEdu = async (id: number) => {
    await deleteEducationFromEmployee(employeeId.value, id);
    await loadAll();
};
const handleDeletedCert = async (id: number) => {
    await deleteCertificationFromEmployee(employeeId.value, id);
    await loadAll();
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
                        <SkillItem :skill="s">
                            <template #actions>
                                <DeleteEmployeeSkillButton :employee-id="employeeId" :skill-id="s.id"
                                                           @deleted="loadAll"/>
                            </template>
                        </SkillItem>
                    </div>
                </div>
                <AddEmployeeSkillForm :employee-id="employeeId" @added="loadAll"/>
            </section>

            <!-- Work Experience -->
            <section>
                <h3 class="text-lg font-semibold mb-3">Опыт работы</h3>
                <div class="flex flex-col gap-3 mb-4">
                    <div v-for="we in work" :key="we.id" class="space-y-2">
                        <WorkExperienceEdit :work-experience="we">
                            <template #actions>
                                <Button icon="pi pi-trash" severity="danger" text @click="handleDeletedWork(we.id)"/>
                            </template>
                        </WorkExperienceEdit>
                    </div>
                </div>
                <AddWorkExperienceForm :employee-id="employeeId" @added="loadAll"/>
            </section>

            <!-- Education -->
            <section>
                <h3 class="text-lg font-semibold mb-3">Образование</h3>
                <div class="flex flex-col gap-3 mb-4">
                    <div v-for="e in educations" :key="e.id" class="space-y-2">
                        <EducationEdit :education="e">
                            <template #actions>
                                <Button icon="pi pi-trash" severity="danger" text @click="handleDeletedEdu(e.id)"/>
                            </template>
                        </EducationEdit>
                    </div>
                </div>
                <AddEducationForm :employee-id="employeeId" @added="loadAll"/>
            </section>

            <!-- Certifications -->
            <section>
                <h3 class="text-lg font-semibold mb-3">Сертификаты</h3>
                <div class="flex flex-col gap-3 mb-4">
                    <div v-for="c in certs" :key="c.id" class="space-y-2">
                        <CertificationEdit :certification="c">
                            <template #actions>
                                <Button icon="pi pi-trash" severity="danger" text @click="handleDeletedCert(c.id)"/>
                            </template>
                        </CertificationEdit>
                    </div>
                </div>
                <AddCertificationForm :employee-id="employeeId" @added="loadAll"/>
            </section>
        </template>
    </div>
</template>
