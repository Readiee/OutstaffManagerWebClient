<script setup lang="ts">
import type { Candidate } from '@entities/project-role';
import type { SelectionStatus } from '@shared';
import { CandidateRow } from '@entities/employee';
import { Card } from 'primevue';
import { ref, computed } from 'vue';

const props = defineProps<{
    candidates: Candidate[];
    loading: boolean;
    isManager: boolean;
    isDraft?: boolean;
    roleId: number;
    projectId: number;
}>();

const emit = defineEmits<{
    (e: 'refresh'): void;
    (e: 'add'): void;
}>();

const statusFilter = ref<SelectionStatus | 'all'>('all');

const statusOptions = [
    { label: 'Все', value: 'all' },
    { label: 'Отобран', value: 'selected' },
    { label: 'Не прошел отбор', value: 'rejected' },
    { label: 'На рассмотрении', value: 'none' },
];

const filteredCandidates = computed(() => {
    if (statusFilter.value === 'all') return props.candidates;
    return props.candidates.filter(c => c.selectionStatus === statusFilter.value);
});

import { useAssignCandidateToRole } from '@features/project-role/assign-candidate';

const { removeCandidate } = useAssignCandidateToRole();

const handleRemoveCandidate = async (candidateId: number) => {
    await removeCandidate(props.roleId, candidateId);
    emit('refresh');
};

const handleViewResume = (candidateId: number) => {
    // TODO: Navigate to resume view
    console.log('View resume for candidate', candidateId);
};

const getStatusText = (status: SelectionStatus | undefined): string => {
    switch (status) {
        case 'selected': return 'Отобран';
        case 'rejected': return 'Не прошел отбор';
        default: return 'На рассмотрении';
    }
};

const getStatusSeverity = (status: SelectionStatus | undefined): 'success' | 'danger' | 'warn' => {
    switch (status) {
        case 'selected': return 'success';
        case 'rejected': return 'danger';
        default: return 'warn';
    }
};
</script>

<template>
    <section>
        <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-semibold text-surface-900 dark:text-surface-0">
                Кандидаты
            </h3>
            <div class="flex items-center gap-2">
                <Select
                    v-model="statusFilter"
                    :options="statusOptions"
                    optionLabel="label"
                    optionValue="value"
                    class="w-40"
                />
                <Button 
                    v-if="isManager && isDraft"
                    label="Добавить" 
                    icon="pi pi-plus" 
                    severity="primary"
                    @click="emit('add')"
                />
            </div>
        </div>
        
        <div v-if="loading" class="flex justify-center py-4">
            <ProgressSpinner style="width: 40px; height: 40px" />
        </div>
        
        <div v-else class="space-y-2">
            <div     
                v-for="candidate in filteredCandidates" 
                :key="candidate.id"
                class="rounded-lg py-1 px-3 border border-surface-200 dark:border-surface-700"
            >
                <CandidateRow 
                    :candidate="candidate" 
                    :status="candidate.status"
                    :resumeStatus="candidate.resumeStatus"
                >
                    <template #actions>
                        <TheTag 
                            v-if="candidate.status !== 'none'"
                            :value="getStatusText(candidate.status)" 
                            :severity="getStatusSeverity(candidate.status)"
                            size="small"
                        />
                        <Button 
                            label="Резюме" 
                            icon="pi pi-chevron-right" 
                            iconPos="right"
                            severity="secondary" 
                            size="small"
                            @click="handleViewResume(candidate.id)"
                        />
                        <Button 
                            v-if="isManager && isDraft"
                            icon="pi pi-times" 
                            severity="danger" 
                            text
                            size="small"
                            @click="handleRemoveCandidate(candidate.id)"
                        />
                    </template>
                </CandidateRow>
            </div>
        </div>
        
        <div v-if="!loading && filteredCandidates.length === 0" class="text-center py-8 text-surface-500">
            Кандидаты не найдены
        </div>
    </section>
</template>
