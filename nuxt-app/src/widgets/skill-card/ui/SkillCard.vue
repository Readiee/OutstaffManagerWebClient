<script setup lang="ts">
import type { Skill } from '../../../entities/skill/model/types';
import SkillItem from '../../../entities/skill/ui/SkillItem.vue';
import { DeleteSkillButton } from '../../../features/skill/delete';

const props = defineProps<{
    skill: Skill;
    roleId?: number;
    showDeleteButton?: boolean;
}>();

const emit = defineEmits<{
    (e: 'deleted'): void;
}>();

const handleSkillDeleted = () => {
    emit('deleted');
};
</script>

<template>
    <SkillItem :skill="skill">
        <template #actions>
            <DeleteSkillButton 
                v-if="showDeleteButton && roleId"
                :roleId="roleId" 
                :skillId="skill.id" 
                @deleted="handleSkillDeleted" 
            />
        </template>
    </SkillItem>
</template>
