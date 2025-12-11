<script setup lang="ts">
import { EmployeeRow } from '@entities/employee';
import { type Employee } from '@entities/employee';
import { type ProjectRole } from '@entities/project-role';
import { CandidateRow } from '@entities/employee';
import { ProjectRoleCard } from '@widgets/project-role-card'
import { getProjectRoles } from '@entities/project-role/api';
import { ROLES } from '@shared';
import { ref } from 'vue';

const colors = ['default', 'yellow', 'blue', 'green', 'red', 'purple', 'orange'] as const;

const candidate: Employee = {
    id: 1,
    name: 'John Doe',
    avatar: 'https://avatar.iran.liara.run/public/1.jpg',
    projectsCount: 5,
    skills: [
        { name: 'JavaScript', level: 'senior' },
        { name: 'TypeScript', level: 'middle' },
        { name: 'React', level: 'junior' },
    ],
};

const projectRole = ref<ProjectRole | null>(null);
projectRole.value = (await getProjectRoles(1))[0] || null;

</script>

<template>
  <div class="p-8 flex flex-col gap-8">
    <h1 class="text-3xl font-bold mb-4">Design System / Component Gallery</h1>

    <section>
      <ProjectRoleCard v-if="projectRole" :userRole="ROLES.MANAGER" :role="projectRole" />
    </section>

    <section>
      <h2 class="text-xl font-semibold mb-4">EmployeeRow</h2>
      <EmployeeRow :employee="candidate" />
    </section>

    <section>
      <h2 class="text-xl font-semibold mb-4">CandidateRow</h2>
      <CandidateRow :candidate="candidate" :status="'selected'" :resumeStatus="'modified'" />
    </section>

    <section>
      <h2 class="text-xl font-semibold mb-4 ">TheButton</h2>
      <div class="flex gap-2">
        <TheButton v-for="color in colors" :key="color" :label="color" :color="color" />
      </div>
    </section>

    <section>
      <h2 class="text-xl font-semibold mb-4">TheChip</h2>
      <div class="flex gap-2">
        <TheChip v-for="color in colors" :key="color" :label="color" :color="color" />
      </div>
    </section>

    <section>
      <h2 class="text-xl font-semibold mb-4">TheLogo</h2>
      <div class="flex gap-2">
        <TheLogo />
      </div>
    </section>

    <section>
      <h2 class="text-xl font-semibold mb-4">AvatarWithText</h2>
      <div class="flex flex-col gap-4">
        <TheAvatarWithText name="Alice Wonderland" description="Product Manager" />
        <TheAvatarWithText name="Bob Builder" description="Construction" avatarSize="small" />
      </div>
    </section>

  </div>
</template>
