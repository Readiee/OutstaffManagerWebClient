<script setup lang="ts">
import AddSkillForm from '../../../features/skill/add/ui/AddSkillForm.vue';
import SkillCard from '../../../widgets/skill-card/ui/SkillCard.vue';

const handleSkillDeleted = () => {
  console.log('Skill deleted!');
};

const handleSkillAdded = (skill: any) => {
  console.log('Skill added:', skill);
};

const handleCancel = () => {
  console.log('Add skill cancelled');
};
</script>

<template>
  <InformationCard />
  <SkillCard 
    :skill="{ id: 2, name: 'Навык 2', level: 'middle', description: 'Описание второго навыка', maxLength: 100 }" 
    :role-id="1"
    :show-delete-button="true"
    @deleted="handleSkillDeleted"
  />
  <AddSkillForm 
    :role-id="1"
    @added="handleSkillAdded"
    @cancel="handleCancel"
  />
</template>

<style scoped>

</style>