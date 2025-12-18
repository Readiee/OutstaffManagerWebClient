<script setup lang="ts">
import { ref, onMounted } from 'vue';
import WorkExperienceItem from '@entities/work-experience/ui/WorkExperienceItem.vue';
import EducationItem from '@entities/education/ui/EducationItem.vue';
import CertificationItem from '@entities/certification/ui/CertificationItem.vue';
import { EducationViewLink, EducationEdit } from '@features/education';
import { WorkExperienceEdit } from '@features/work-experience';
import { CertificationViewLink, CertificationEdit } from '../../../features/certification';
import { getWorkExperiences, type WorkExperience } from '@entities/work-experience';
import { getEducation, type Education } from '@entities/education';
import { getCertifications, type Certification } from '@entities/certification';
import { ProfileViewPanel } from '@widgets/profile-view-panel';
import { ProfileEditPanel } from '@widgets/profile-edit-panel';

// Reactive data
const workExperiences = ref<WorkExperience[]>([]);
const education = ref<Education[]>([]);
const certifications = ref<Certification[]>([]);
const isLoading = ref(true);
const error = ref<string | null>(null);

// Load data using the new API structure
const loadData = async () => {
    try {
        isLoading.value = true;
        error.value = null;
        
        // Using mock user ID 1 for demo purposes
        const userId = 1;
        
        // Load all data in parallel
        const [workExp, edu, certs] = await Promise.all([
            getWorkExperiences(userId),
            getEducation(userId),
            getCertifications(userId)
        ]);
        
        workExperiences.value = workExp;
        education.value = edu;
        certifications.value = certs;
    } catch (err) {
        error.value = err instanceof Error ? err.message : 'Failed to load data';
        console.error('Error loading work experience data:', err);
    } finally {
        isLoading.value = false;
    }
};

// Load data on component mount
onMounted(() => {
    loadData();
});

const openCertificationLink = (link: string) => {
    window.open(link, '_blank');
};
</script>

<template>
    <div class="space-y-8">
        <!-- Loading State -->
        <div v-if="isLoading" class="text-center py-8">
            <div class="text-surface-600 dark:text-surface-400">Loading data...</div>
        </div>

        <!-- Error State -->
        <div v-else-if="error" class="text-center py-8">
            <div class="text-red-600 dark:text-red-400">Error: {{ error }}</div>
        </div>

        <template v-else>
            <!-- Work Experience Section -->
            <div>
                <h2 class="text-2xl font-bold text-surface-900 dark:text-surface-0 mb-4">
                    Work Experience
                </h2>
                <div class="space-y-4">
                    <WorkExperienceItem 
                        v-for="experience in workExperiences"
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
                        v-for="experience in workExperiences"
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
                        v-for="edu in education"
                        :key="edu.id"
                        :education="edu"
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
                        v-for="edu in education"
                        :key="'edit-' + edu.id"
                        :education="edu"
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
                        v-for="certification in certifications"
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
                        v-for="certification in certifications"
                        :key="'edit-' + certification.id"
                        :certification="certification"
                    />
                </div>
            </div>
        </template>
    </div>
</template>
