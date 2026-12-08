<script setup lang="ts">
import { ArrowLeft, BookOpen, ExternalLink, Github, Lock } from 'lucide-vue-next'
import LinkedText from '@/components/ide/LinkedText.vue'
import type { ProjectCategory, ProjectItem } from '@/types/portfolio'

interface Props {
  project: ProjectItem
}

defineProps<Props>()

const emit = defineEmits<{
  backToProjects: []
  selectTech: [tech: string]
  openProject: [slug: string]
}>()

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
  <article class="mx-auto max-w-4xl space-y-8 px-6 py-8">
    <div class="space-y-4 border-b border-[#eef0f5]/[0.08] pb-6">
      <button
        type="button"
        class="unslop-ease inline-flex items-center gap-1.5 font-mono text-xs text-[#767e92] transition-colors hover:text-[#eef0f5] focus-visible:outline-2 focus-visible:outline-[#5b9bff]"
        @click="emit('backToProjects')"
      >
        <ArrowLeft class="h-4 w-4" :stroke-width="1.5" />
        <span>Retour à projects/index.md</span>
      </button>

      <div class="flex flex-wrap items-center gap-2 font-mono text-xs">
        <span class="text-[#5b9bff]">{{ CATEGORY_LABELS[project.category] }}</span>
        <span class="text-[#767e92]">·</span>
        <span class="tabular-nums text-[#a3a9b8]">{{ project.year }}</span>
        <span class="text-[#767e92]">·</span>
        <span class="text-[#767e92]">{{ project.context }}</span>
      </div>

      <div class="space-y-2">
        <h1 class="text-3xl font-medium tracking-[-0.02em] text-[#eef0f5]">
          {{ project.title }}
        </h1>
        <p class="text-base text-[#a3a9b8]">
          {{ project.subtitle }}
        </p>
      </div>

      <div class="flex flex-wrap gap-3 pt-1">
        <a
          v-if="project.repoUrl"
          :href="project.repoUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-primary-highlight unslop-ease inline-flex h-10 items-center gap-2 rounded-lg bg-[#eef0f5] px-4 text-sm font-medium text-[#090b10] transition-colors hover:bg-white"
        >
          <Github class="h-4 w-4" :stroke-width="1.5" />
          <span>Voir sur GitHub</span>
        </a>

        <a
          v-if="project.liveUrl"
          :href="project.liveUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="unslop-ease inline-flex h-10 items-center gap-2 rounded-lg border border-[#eef0f5]/[0.10] bg-[#1c2130] px-4 text-sm font-medium text-[#eef0f5] transition-colors hover:border-[#eef0f5]/[0.20] hover:bg-[#23293b]"
        >
          <ExternalLink class="h-4 w-4 text-[#a3a9b8]" :stroke-width="1.5" />
          <span>Accéder au site</span>
        </a>

        <a
          v-if="project.docsUrl"
          :href="project.docsUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="unslop-ease inline-flex h-10 items-center gap-2 rounded-lg border border-[#eef0f5]/[0.10] bg-[#1c2130] px-4 text-sm font-medium text-[#eef0f5] transition-colors hover:border-[#eef0f5]/[0.20] hover:bg-[#23293b]"
        >
          <BookOpen class="h-4 w-4 text-[#a3a9b8]" :stroke-width="1.5" />
          <span>Documentation technique</span>
        </a>

        <span
          v-if="!project.repoUrl && !project.liveUrl && !project.docsUrl"
          class="inline-flex h-10 items-center gap-2 rounded-lg border border-[#eef0f5]/[0.08] bg-[#141822] px-4 font-mono text-xs text-[#a3a9b8]"
        >
          <Lock class="h-4 w-4 text-[#767e92]" :stroke-width="1.5" />
          <span>Dépôt privé (livrable de stage validé)</span>
        </span>
      </div>
    </div>

    <section class="space-y-3">
      <h2 class="text-base font-medium text-[#eef0f5]">Présentation</h2>
      <p class="text-[15px] leading-relaxed text-[#a3a9b8]">
        <LinkedText
          :text="project.summary"
          :exclude-slug="project.slug"
          @open-project="emit('openProject', $event)"
        />
      </p>
    </section>

    <section class="space-y-3">
      <h2 class="text-base font-medium text-[#eef0f5]">Architecture technique</h2>
      <div
        class="rounded-xl border border-[#eef0f5]/[0.08] bg-[#141822] p-4 text-sm leading-relaxed text-[#a3a9b8]"
      >
        <LinkedText
          :text="project.architecture"
          :exclude-slug="project.slug"
          @open-project="emit('openProject', $event)"
        />
      </div>
    </section>

    <section class="space-y-3">
      <h2 class="text-base font-medium text-[#eef0f5]">Points clés &amp; Résultats</h2>
      <ul class="space-y-2.5">
        <li
          v-for="item in project.highlights"
          :key="item"
          class="flex items-start gap-2.5 text-sm leading-relaxed text-[#a3a9b8]"
        >
          <span
            class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#5b9bff]"
            aria-hidden="true"
          ></span>
          <LinkedText
            :text="item"
            :exclude-slug="project.slug"
            @open-project="emit('openProject', $event)"
          />
        </li>
      </ul>
    </section>

    <section class="space-y-3">
      <h2 class="text-base font-medium text-[#eef0f5]">Stack utilisée</h2>
      <div class="flex flex-wrap gap-2">
        <button
          v-for="tech in project.stack"
          :key="tech"
          type="button"
          class="unslop-ease rounded-md border border-[#eef0f5]/[0.08] bg-[#141822] px-3 py-1 font-mono text-xs text-[#a3a9b8] transition-colors hover:border-[#eef0f5]/[0.18] hover:text-[#eef0f5] focus-visible:outline-2 focus-visible:outline-[#5b9bff]"
          @click="emit('selectTech', tech)"
        >
          {{ tech }}
        </button>
      </div>
    </section>
  </article>
</template>
