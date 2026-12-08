<script setup lang="ts">
import { ArrowRight, Download } from 'lucide-vue-next'
import { computed } from 'vue'
import LinkedText from '@/components/ide/LinkedText.vue'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import type { IdeFileId } from '@/types/ide'
import type { ProjectCategory } from '@/types/portfolio'
import { calculateAge } from '@/utils/age'

const emit = defineEmits<{
  openFile: [fileId: IdeFileId]
}>()

const age = computed(() => calculateAge(profile.birthDate))
const featuredHighlights = computed(() => projects.filter((p) => p.featured).slice(0, 4))

const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  ia: 'IA',
  backend: 'Backend',
  fullstack: 'Fullstack',
  mobile: 'Mobile',
  tooling: 'Tooling',
  frontend: 'Frontend',
}
</script>

<template>
  <section class="mx-auto max-w-4xl space-y-12 px-6 py-10">
    <header class="space-y-6 border-b border-[#eef0f5]/[0.08] pb-10">
      <div class="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-[#a3a9b8]">
        <span class="inline-flex items-center gap-2 text-[#eef0f5]">
          <span class="h-1.5 w-1.5 rounded-full bg-[#4cc38a]" aria-hidden="true"></span>
          <span>{{ profile.availability }}</span>
        </span>
        <span class="text-[#767e92]">·</span>
        <span class="tabular-nums text-[#767e92]">{{ profile.location }} · {{ age }} ans</span>
      </div>

      <div class="space-y-2">
        <h1 class="text-4xl font-medium tracking-[-0.025em] text-[#eef0f5] sm:text-5xl">
          {{ profile.name }}
        </h1>
        <p class="text-lg font-normal text-[#a3a9b8]">
          {{ profile.role }}
        </p>
        <p class="text-sm text-[#767e92]">
          {{ profile.education }}
        </p>
      </div>

      <p class="max-w-2xl text-[15px] leading-relaxed text-[#a3a9b8]">
        {{ profile.bio }}
      </p>

      <div class="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="button"
          class="btn-primary-highlight unslop-ease inline-flex h-11 items-center gap-2 rounded-lg bg-[#eef0f5] px-5 text-sm font-medium text-[#090b10] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-[#5b9bff]"
          @click="emit('openFile', 'projects')"
        >
          <span>Explorer les projets</span>
          <ArrowRight class="h-4 w-4" :stroke-width="1.5" />
        </button>

        <a
          :href="profile.cvPdfUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="unslop-ease inline-flex h-11 items-center gap-2 rounded-lg border border-[#eef0f5]/[0.10] bg-[#1c2130] px-5 text-sm font-medium text-[#eef0f5] transition-colors hover:border-[#eef0f5]/[0.20] hover:bg-[#23293b] focus-visible:outline-2 focus-visible:outline-[#5b9bff]"
        >
          <Download class="h-4 w-4 text-[#a3a9b8]" :stroke-width="1.5" />
          <span>Télécharger le CV (PDF)</span>
        </a>

        <button
          type="button"
          class="unslop-ease px-2 py-2 text-sm text-[#a3a9b8] underline-offset-4 transition-colors hover:text-[#eef0f5] hover:underline focus-visible:outline-2 focus-visible:outline-[#5b9bff]"
          @click="emit('openFile', 'contact')"
        >
          Contacter
        </button>
      </div>
    </header>

    <section aria-label="Repères techniques" class="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <div class="rounded-xl border border-[#eef0f5]/[0.08] bg-[#141822] p-4">
        <div class="font-mono text-2xl font-medium tabular-nums text-[#eef0f5]">8</div>
        <div class="mt-1.5 text-xs text-[#767e92]">Études de cas phares</div>
      </div>
      <div class="rounded-xl border border-[#eef0f5]/[0.08] bg-[#141822] p-4">
        <div class="font-mono text-2xl font-medium tabular-nums text-[#eef0f5]">5</div>
        <div class="mt-1.5 text-xs text-[#767e92]">Pôles techniques</div>
      </div>
      <div class="rounded-xl border border-[#eef0f5]/[0.08] bg-[#141822] p-4">
        <div class="font-mono text-2xl font-medium tabular-nums text-[#eef0f5]">203</div>
        <div class="mt-1.5 text-xs text-[#767e92]">
          <LinkedText
            text="Tests pytest sur NaturSQL"
            @open-project="(slug) => emit('openFile', `project:${slug}`)"
          />
        </div>
      </div>
      <div class="rounded-xl border border-[#eef0f5]/[0.08] bg-[#141822] p-4">
        <div class="font-mono text-2xl font-medium tabular-nums text-[#5b9bff]">&gt; 90%</div>
        <div class="mt-1.5 text-xs text-[#767e92]">
          <LinkedText
            text="Couverture Vitest sur FootNow"
            @open-project="(slug) => emit('openFile', `project:${slug}`)"
          />
        </div>
      </div>
    </section>

    <section class="space-y-4">
      <div class="flex items-center justify-between">
        <h2 class="text-base font-medium text-[#eef0f5]">Sélection de projets phares</h2>
        <button
          type="button"
          class="unslop-ease font-mono text-xs text-[#a3a9b8] underline-offset-4 transition-colors hover:text-[#eef0f5] hover:underline"
          @click="emit('openFile', 'projects')"
        >
          Tout voir
        </button>
      </div>

      <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
        <button
          v-for="project in featuredHighlights"
          :key="project.id"
          type="button"
          class="unslop-ease group rounded-xl border border-[#eef0f5]/[0.08] bg-[#141822] p-5 text-left transition-colors hover:border-[#eef0f5]/[0.16] hover:bg-[#181d29] focus-visible:outline-2 focus-visible:outline-[#5b9bff]"
          @click="emit('openFile', `project:${project.slug}`)"
        >
          <div class="flex items-center justify-between gap-2 font-mono text-xs">
            <span class="text-[#5b9bff]">{{ CATEGORY_LABELS[project.category] }}</span>
            <span class="tabular-nums text-[#767e92]">{{ project.year }}</span>
          </div>
          <h3 class="mt-2.5 text-base font-medium text-[#eef0f5]">
            {{ project.title }}
          </h3>
          <p class="mt-1.5 line-clamp-2 text-sm text-[#a3a9b8]">
            {{ project.subtitle }}
          </p>
          <div class="mt-4 flex flex-wrap gap-1.5">
            <span
              v-for="tech in project.stack.slice(0, 4)"
              :key="tech"
              class="rounded-md border border-[#eef0f5]/[0.06] bg-[#0e1118] px-2 py-0.5 font-mono text-xs text-[#a3a9b8]"
            >
              {{ tech }}
            </span>
          </div>
        </button>
      </div>
    </section>
  </section>
</template>
