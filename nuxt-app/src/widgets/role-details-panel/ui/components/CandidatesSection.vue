<script setup lang="ts">
import type { Candidate } from '@entities/candidate';
import type { SelectionStatus } from '@shared';
import { CandidateRow } from '@entities/candidate';
import { useRemoveCandidateFromRole } from '@features/candidate';
import { ref, computed } from 'vue';
import { SELECTION_STATUSES } from '@shared';

const router = useRouter();

const props = defineProps<{
    candidates: Candidate[];
    loading: boolean;
    isManager: boolean;
    isClient?: boolean;
    isDraft?: boolean;
    isApproval?: boolean;
    isReadonly?: boolean;
    roleId: number;
    projectId: number;
    companyId: number;
}>();

const emit = defineEmits<{
    (e: 'refresh'): void;
    (e: 'add'): void;
    (e: 'select', candidateId: number): void;
}>();

const statusFilter = ref<SelectionStatus | 'all'>('all');

const statusOptions = [
    { label: 'Все', value: 'all' },
    { label: 'Отобран', value: 'selected' },
    { label: 'Не прошел отбор', value: 'rejected' },
    { label: null, value: 'none' },
] as const satisfies Array<{ label: string; value: SelectionStatus | 'all' }>;

const filteredCandidates = computed(() => {
    if (statusFilter.value === 'all') return props.candidates;
    return props.candidates.filter(c => c.selectionStatus === statusFilter.value);
});


const { removeCandidate } = useRemoveCandidateFromRole();

const handleRemoveCandidate = async (candidateId: number) => {
    const success = await removeCandidate(props.roleId, candidateId);
    if (success) {
        emit('refresh');
    }
};

const handleViewResume = (candidate: Candidate) => {
    const basePath = `/projects/${props.projectId}/roles/${props.roleId}/candidates/${candidate.id}/resume`;
    const path = props.isManager ? `/companies/${props.companyId}${basePath}` : basePath;
    
    const query: Record<string, any> = {};
    if (props.isManager && candidate.originalEmployeeId) {
        query.origEmployeeId = candidate.originalEmployeeId;
    }

    router.push({ path, query });
};

const getStatusText = (status: SelectionStatus | undefined): string => {
    switch (status) {
        case 'selected': return 'Отобран';
        case 'rejected': return 'Не отобран';
        default: return 'На рассмотрении';
    }
};

const getStatusSeverity = (status: SelectionStatus | undefined): 'success' | 'secondary' | 'warn' => {
    switch (status) {
        case 'selected': return 'success';
        case 'rejected': return 'secondary';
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
                    :status="candidate.selectionStatus"
                    :resumeStatus="candidate.resumeStatus"
                >
                    <template #actions>
                        <TheTag 
                            v-if="candidate.selectionStatus !== 'none'"
                            :value="getStatusText(candidate.selectionStatus)" 
                            :severity="getStatusSeverity(candidate.selectionStatus)"
                            size="small"
                        />
                        <Button 
                            label="Резюме" 
                            icon="pi pi-chevron-right" 
                            iconPos="right"
                            severity="secondary" 
                            size="small"
                            @click="handleViewResume(candidate)"
                        />
                        <Button 
                            v-if="isManager && isDraft"
                            icon="pi pi-times" 
                            severity="danger" 
                            text
                            size="small"
                            @click="handleRemoveCandidate(candidate.id)"
                        />
                        <Button 
                            v-if="isClient && isApproval && candidate.selectionStatus !== SELECTION_STATUSES.SELECTED && !isReadonly"
                            label="Отобрать"
                            size="small"
                            @click="emit('select', candidate.id)"
                        />
                        <Button
                             v-if="isClient && isApproval && candidate.selectionStatus === SELECTION_STATUSES.SELECTED"
                             label="Отобран"
                             icon="pi pi-check"
                             severity="success"
                             disabled
                             size="small"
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
