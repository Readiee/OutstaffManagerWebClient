<script setup lang="ts">
import type { Company } from '@entities/company';
import { CompanyInfoCard } from '@entities/company';
import { EditCompanyProfileButton } from '@features/company/edit-profile';

defineProps<{
    company: Company;
}>();

const handleEdit = () => {
    // TODO: Open edit company dialog
    console.log('Edit company profile');
};
</script>

<template>
    <CompanyInfoCard :company="company">
        <template #actions>
            <EditCompanyProfileButton @edit="handleEdit" />
        </template>
    </CompanyInfoCard>
</template>
