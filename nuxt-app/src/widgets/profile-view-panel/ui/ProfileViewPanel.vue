<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';
import { type Skill, SkillItem } from '@entities/skill';
import { type WorkExperience, WorkExperienceItem } from '@entities/work-experience';
import { type Education, EducationItem } from '@entities/education';
import { type Certification, CertificationItem } from '@entities/certification';
import { CertificationViewLink as ViewCertificationLink } from '@features/certification';
import { useSessionStore } from '@entities/session';

// API
import { getEmployeeSkills } from '@entities/skill/api';
import { getEmployeeWorkExperience } from '@entities/work-experience/api';
import { getEmployeeEducation } from '@entities/education/api';
import { getEmployeeCertifications } from '@entities/certification/api';

const props = defineProps<{ employeeId?: number }>();
const sessionStore = useSessionStore();

const loading = ref(true);
const skills = ref<Skill[]>([]);
const work = ref<WorkExperience[]>([]);
const education = ref<Education[]>([]);
const certifications = ref<Certification[]>([]);

const loadAll = async () => {
    loading.value = true;
    try {
        const eid = props.employeeId ?? sessionStore.user?.id ?? 1;
        
        // Parallel requests
        const [s, c] = await Promise.all([
            getEmployeeSkills(eid),
            // getEmployeeWorkExperience(eid),
            // getEmployeeEducation(eid),
            getEmployeeCertifications(eid)
        ]);
        
        skills.value = s;
        // work.value = w;
        // education.value = e;
        certifications.value = c;
    } catch (e) {
        console.error('Failed to load profile data', e);
    } finally {
        loading.value = false;
    }
};

onMounted(loadAll);
watch(() => props.employeeId, () => loadAll());
</script>

<template>
    <div class="flex flex-col gap-6">
        <div v-if="loading" class="flex justify-center py-8">
            <ProgressSpinner />
        </div>
        <template v-else>
            <section>
                <h3 class="text-lg font-semibold mb-3">Технические навыки</h3>
                <div class="flex flex-col gap-2">
                    <SkillItem v-for="s in skills" :key="s.id" :skill="s" />
                </div>
            </section>

            <section>
                <h3 class="text-lg font-semibold mb-3">Опыт работы</h3>
                <div class="flex flex-col gap-3">
                    <WorkExperienceItem v-for="we in work" :key="we.id" :work-experience="we" />
                </div>
            </section>

            <section>
                <h3 class="text-lg font-semibold mb-3">Образование</h3>
                <div class="flex flex-col gap-3">
                    <EducationItem v-for="ed in education" :key="ed.id" :education="ed" />
                </div>
            </section>

            <section>
                <h3 class="text-lg font-semibold mb-3">Сертификаты</h3>
                <div class="flex flex-col gap-2">
                    <CertificationItem v-for="cert in certifications" :key="cert.id" :certification="cert">
                        <template #link>
                            <ViewCertificationLink :certification="cert" />
                        </template>
                    </CertificationItem>
                </div>
            </section>
        </template>
    </div>
</template>
