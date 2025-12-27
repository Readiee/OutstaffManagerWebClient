<script setup lang="ts">
import { computed, ref } from 'vue';
import type { Resume } from '../model/types';
import { formatIsoDate } from '../../../shared';

const props = defineProps<{
  resume: Resume;
}>();

const root = ref<HTMLDivElement | null>(null);

const createdAtText = computed(() => {
  if (!props.resume.createdAt) return '';
  try {
    const d = new Date(props.resume.createdAt);
    return d.toLocaleDateString('ru-RU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }) + ' в ' + d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  } catch {
    return props.resume.createdAt || '';
  }
});

const skillColor = (level: string) => {
  switch (level?.toLowerCase()) {
    case 'senior': return '#ef4444';
    case 'middle': return '#eab308';
    case 'junior': return '#22c55e';
    default: return '#3b82f6';
  }
};

const formatSkillLevel = (level: string) => {
  switch (level?.toLowerCase()) {
    case 'junior': return 'Junior';
    case 'middle': return 'Middle';
    case 'senior': return 'Senior';
    case 'any': return '';
    default: return level;
  }
};

const ensureProtocol = (link: string) => {
  if (!link) return '';
  if (/^https?:\/\//i.test(link)) return link;
  return `https://${link}`;
};

// expose element for PDF export
defineExpose({ root });
</script>

<template>
  <div ref="root" class="bg-white shadow rounded-lg p-6 border border-surface-200 text-zinc-900 print:shadow-none print:border-none print:p-0 print:rounded-none">
    <!-- Header -->
    <div class="grid grid-cols-[96px_1fr] gap-4 items-center">
      <img v-if="resume.avatar" :src="resume.avatar" alt="avatar" class="w-24 h-24 rounded-lg object-cover" />
      <div v-else class="w-24 h-24 rounded-lg bg-surface-200" />
      <div class="flex flex-col">
        <div class="uppercase text-xs tracking-widest text-zinc-600">{{ resume.title || 'Специалист' }}</div>
        <div class="text-2xl font-bold text-zinc-900">{{ resume.name }}</div>
        <div class="flex items-center gap-4 text-zinc-600 text-sm mt-1">
          <div v-if="resume.email" class="flex items-center gap-2"><i class="pi pi-envelope" /> {{ resume.email }}</div>
          <div v-if="resume.location" class="flex items-center gap-2"><i class="pi pi-map-marker" /> {{ resume.location }}</div>
        </div>
      </div>
    </div>

    <div class="my-6 border-b" />

    <!-- Summary + Skills -->
    <div class="grid grid-cols-1 md:grid-cols-2 print:grid-cols-2 gap-8">
      <div>
        <div class="font-semibold mb-2">Резюме</div>
        <p class="text-zinc-700 text-sm whitespace-pre-line">{{ resume.summary }}</p>
      </div>
      <div>
        <div class="font-semibold mb-2">Навыки</div>
        <div class="grid grid-cols-2 gap-y-2">
          <div v-for="(s, idx) in resume.skills" :key="s.id" class="flex items-center gap-2 text-sm">
            <span class="inline-block w-2 h-2 rounded-full shrink-0" :style="{ background: skillColor(s.level), 'print-color-adjust': 'exact', '-webkit-print-color-adjust': 'exact' }" />
            <span class="font-medium flex flex-col ml-1">
              {{ s.name }}
              <span v-if="formatSkillLevel(s.level)" class="text-zinc-500 font-normal text-xs">{{ formatSkillLevel(s.level) }}</span>
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Education -->
    <div class="mt-8">
      <div class="font-semibold mb-3">Образование</div>
      <div class="space-y-5">
        <div v-for="e in resume.education" :key="e.id" class="grid grid-cols-1 md:grid-cols-[140px_1fr_auto] print:grid-cols-[140px_1fr_auto] gap-3">
          <div class="text-zinc-600 text-sm">
            {{ formatIsoDate(e.startDate) }} – {{ e.currentEducation ? 'Сейчас' : formatIsoDate(e.endDate) }}
          </div>
          <div>
            <div class="font-semibold">{{ e.institution }}</div>
            <div class="text-zinc-700 text-sm">{{ e.field }} ({{ e.degree }})</div>
            <div v-if="e.description" class="text-zinc-700 text-sm mt-2">{{ e.description }}</div>
          </div>
          <div class="text-zinc-600 text-sm text-right">
            <div>{{ e.location }}</div>
            <div v-if="e.grade">Ср. оценка: {{ e.grade }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Work Experience -->
    <div class="mt-8">
      <div class="font-semibold mb-3">Опыт работы</div>
      <div class="space-y-6">
        <div v-for="w in resume.work" :key="w.id" class="grid grid-cols-1 md:grid-cols-[140px_1fr_auto] print:grid-cols-[140px_1fr_auto] gap-3">
          <div class="text-zinc-600 text-sm">
            {{ formatIsoDate(w.startDate) }} – {{ w.currentJob ? 'Сейчас' : formatIsoDate(w.endDate) }}
          </div>
          <div>
            <div class="font-semibold">{{ w.jobTitle }}</div>
            <div class="text-zinc-700 text-sm">{{ w.description }}</div>
          </div>
          <div class="text-zinc-600 text-sm text-right">
            <div>{{ w.company }}</div>
            <div>{{ w.location }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Certifications -->
    <div v-if="resume.certifications?.length" class="mt-8">
      <div class="font-semibold mb-3">Сертификаты</div>
      <div class="space-y-4">
        <div v-for="c in resume.certifications" :key="c.id" class="flex gap-4 items-start">
          <div class="w-12 h-12 flex items-center justify-center bg-blue-50 text-blue-600 rounded-lg shrink-0">
            <i class="pi pi-verified text-xl"></i>
          </div>
          <div>
            <div class="font-medium text-zinc-900">{{ c.name }}</div>
            <div class="text-sm text-zinc-600">{{ c.issuer }} • {{ formatIsoDate(c.date) }}</div>
            <a v-if="c.link" :href="ensureProtocol(c.link)" target="_blank" class="text-sm text-blue-600 hover:underline mt-1 inline-block">
              Посмотреть сертификат
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <div v-if="createdAtText" class="mt-8 text-xs text-zinc-500">Создано: {{ createdAtText }}</div>
  </div>
</template>
