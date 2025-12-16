<script setup lang="ts">
import type { ProjectRoleSkill } from '@entities/project-role';
import type { SkillLevel } from '@shared';
import { SkillCard } from '@widgets/skill-card';
import { useAddSkill, AddSkillForm } from '@features/skill/add';

const props = defineProps<{
    roleId: number;
    skills: (ProjectRoleSkill)[];
    isReadonly: boolean;
}>();

const emit = defineEmits<{
    (e: 'refresh'): void;
}>();

const { addSkillToRole } = useAddSkill();
const showAddSkillForm = ref(false);

const handleSkillAdded = async (event: { skillName: string, level: SkillLevel, description?: string }) => {
    await addSkillToRole(props.roleId, event.skillName, event.level, event.description);
    emit('refresh');
    showAddSkillForm.value = false;
}

</script>

<template>
    <section class="mb-6">
        <h3 class="text-lg font-semibold text-surface-900 dark:text-surface-0 mb-3">
            Требования к навыкам
        </h3>
        
        <div class="space-y-2">
            <SkillCard
                v-for="skill in skills" 
                :key="skill.id" 
                :skill="skill"
                :roleId="roleId"
                :showDeleteButton="!isReadonly"
                @deleted="emit('refresh')"
            />
        </div>

        <div v-if="!isReadonly">
            <Button
                v-if="!showAddSkillForm"
                label="Добавить навык"
                icon="pi pi-plus"
                @click="showAddSkillForm = true"
            />
            <AddSkillForm
                v-else
                :roleId="roleId"
                @added="handleSkillAdded($event)"
                @cancel="showAddSkillForm = false"
            />
        </div>
       
        
        <div v-if="skills.length === 0" class="text-center py-4 text-surface-500">
            Требования к навыкам не указаны
        </div>
    </section>
</template>
