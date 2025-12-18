<script setup lang="ts">
import WorkExperienceItem from '@entities/work-experience/ui/WorkExperienceItem.vue';
import EducationItem from '@entities/education/ui/EducationItem.vue';
import CertificationItem from '@entities/certification/ui/CertificationItem.vue';
import { EducationViewLink, EducationEdit } from '@features/education';
import { WorkExperienceEdit } from '@features/work-experience';
import { CertificationViewLink, CertificationEdit } from '../../../features/certification';
import { mockWorkExperiences } from '@entities/work-experience';
import { mockEducation } from '@entities/education';
import { mockCertifications } from '@entities/certification';

const openCertificationLink = (link: string) => {
    window.open(link, '_blank');
};
</script>

<template>
    <div class="space-y-8">
        <!-- Work Experience Section -->
        <div>
            <h2 class="text-2xl font-bold text-surface-900 dark:text-surface-0 mb-4">
                Work Experience
            </h2>
            <div class="space-y-4">
                <WorkExperienceItem 
                    v-for="experience in mockWorkExperiences"
                    :key="experience.id"
                    :work-experience="experience"
                >
                    <template #actions>
                        <!-- Action buttons can be added here by parent components -->
                    </template>
                </WorkExperienceItem>
            </div>
        </div>

        <!-- Work Experience Edit Section -->
        <div>
            <h2 class="text-2xl font-bold text-surface-900 dark:text-surface-0 mb-4">
                Work Experience Edit (Demo)
            </h2>
            <div class="space-y-4">
                <WorkExperienceEdit 
                    v-for="experience in mockWorkExperiences"
                    :key="'edit-' + experience.id"
                    :work-experience="experience"
                />
            </div>
        </div>

        <!-- Education Section -->
        <div>
            <h2 class="text-2xl font-bold text-surface-900 dark:text-surface-0 mb-4">
                Education
            </h2>
            <div class="space-y-4">
                <EducationItem 
                    v-for="education in mockEducation"
                    :key="education.id"
                    :education="education"
                >
                    <template #link>
                        <EducationViewLink to="https://example.com/diploma">
                            Ссылка на диплом
                        </EducationViewLink>
                    </template>
                    <template #actions>
                        <!-- Action buttons can be added here by parent components -->
                    </template>
                </EducationItem>
            </div>
        </div>

        <!-- Education Edit Section -->
        <div>
            <h2 class="text-2xl font-bold text-surface-900 dark:text-surface-0 mb-4">
                Education Edit (Demo)
            </h2>
            <div class="space-y-4">
                <EducationEdit 
                    v-for="education in mockEducation"
                    :key="'edit-' + education.id"
                    :education="education"
                />
            </div>
        </div>

        <!-- Certifications Section -->
        <div>
            <h2 class="text-2xl font-bold text-surface-900 dark:text-surface-0 mb-4">
                Certifications
            </h2>
            <div class="space-y-4">
                <CertificationItem 
                    v-for="certification in mockCertifications"
                    :key="certification.id"
                    :certification="certification"
                >
                    <template #link>
                        <CertificationViewLink to="https://example.com/certification">
                            Ссылка на сертификат
                        </CertificationViewLink>
                    </template>
                    <template #actions>
                        <!-- Action buttons can be added here by parent components -->
                    </template>
                </CertificationItem>
            </div>
        </div>

        <!-- Certification Edit Section -->
        <div>
            <h2 class="text-2xl font-bold text-surface-900 dark:text-surface-0 mb-4">
                Certification Edit (Demo)
            </h2>
            <div class="space-y-4">
                <CertificationEdit 
                    v-for="certification in mockCertifications"
                    :key="'edit-' + certification.id"
                    :certification="certification"
                />
            </div>
        </div>
    </div>
</template>
