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
    <header class="space-y-6 border-b border-hairline pb-10">
      <div class="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-ink-secondary">
        <span class="inline-flex items-center gap-2 text-ink">
          <span class="h-1.5 w-1.5 rounded-full bg-positive" aria-hidden="true"></span>
          <span>{{ profile.availability }}</span>
        </span>
        <span class="text-ink-muted">·</span>
        <span class="tabular-nums text-ink-muted">{{ profile.location }} · {{ age }} ans</span>
      </div>

      <div class="space-y-2">
        <h1 class="text-4xl font-medium tracking-[-0.025em] text-ink sm:text-5xl">
          {{ profile.name }}
        </h1>
        <p class="text-lg font-normal text-ink-secondary">
          {{ profile.role }}
        </p>
        <p class="text-sm text-ink-muted">
          {{ profile.education }}
        </p>
      </div>

      <p class="max-w-2xl text-[15px] leading-relaxed text-ink-secondary">
        {{ profile.bio }}
      </p>

      <div class="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="button"
          class="btn-primary-highlight unslop-ease inline-flex h-11 items-center gap-2 rounded-lg bg-btn-primary px-5 text-sm font-medium text-btn-primary-ink transition-colors hover:bg-btn-primary-hover focus-visible:outline-2 focus-visible:outline-accent"
          @click="emit('openFile', 'projects')"
        >
          <span>Explorer les projets</span>
          <ArrowRight class="h-4 w-4" :stroke-width="1.5" />
        </button>

        <a
          :href="profile.cvPdfUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="unslop-ease inline-flex h-11 items-center gap-2 rounded-lg border border-hairline bg-raised px-5 text-sm font-medium text-ink transition-colors hover:border-border-hover hover:bg-raised-hover focus-visible:outline-2 focus-visible:outline-accent"
        >
          <Download class="h-4 w-4 text-ink-secondary" :stroke-width="1.5" />
          <span>Télécharger le CV (PDF)</span>
        </a>

        <button
          type="button"
          class="unslop-ease px-2 py-2 text-sm text-ink-secondary underline-offset-4 transition-colors hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-accent"
          @click="emit('openFile', 'contact')"
        >
          Contacter
        </button>
      </div>
    </header>

    <section aria-label="Repères techniques" class="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <div class="surface-card rounded-xl border border-hairline bg-card p-4">
        <div class="font-mono text-2xl font-medium tabular-nums text-ink">8</div>
        <div class="mt-1.5 text-xs text-ink-muted">Études de cas phares</div>
      </div>
      <div class="surface-card rounded-xl border border-hairline bg-card p-4">
        <div class="font-mono text-2xl font-medium tabular-nums text-ink">5</div>
        <div class="mt-1.5 text-xs text-ink-muted">Pôles techniques</div>
      </div>
      <div class="surface-card rounded-xl border border-hairline bg-card p-4">
        <div class="font-mono text-2xl font-medium tabular-nums text-ink">203</div>
        <div class="mt-1.5 text-xs text-ink-muted">
          <LinkedText
            text="Tests pytest sur NaturSQL"
            @open-project="(slug) => emit('openFile', `project:${slug}`)"
          />
        </div>
      </div>
      <div class="surface-card rounded-xl border border-hairline bg-card p-4">
        <div class="font-mono text-2xl font-medium tabular-nums text-accent">&gt; 90%</div>
        <div class="mt-1.5 text-xs text-ink-muted">
          <LinkedText
            text="Couverture Vitest sur FootNow"
            @open-project="(slug) => emit('openFile', `project:${slug}`)"
          />
        </div>
      </div>
    </section>

    <section class="space-y-4">
      <div class="flex items-center justify-between">
        <h2 class="text-base font-medium text-ink">Sélection de projets phares</h2>
        <button
          type="button"
          class="unslop-ease font-mono text-xs text-ink-secondary underline-offset-4 transition-colors hover:text-ink hover:underline"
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
          class="surface-card unslop-ease group rounded-xl border border-hairline bg-card p-5 text-left transition-colors hover:border-strong hover:bg-card-hover focus-visible:outline-2 focus-visible:outline-accent"
          @click="emit('openFile', `project:${project.slug}`)"
        >
          <div class="flex items-center justify-between gap-2 font-mono text-xs">
            <span class="text-accent">{{ CATEGORY_LABELS[project.category] }}</span>
            <span class="tabular-nums text-ink-muted">{{ project.year }}</span>
          </div>
          <h3 class="mt-2.5 text-base font-medium text-ink">
            {{ project.title }}
          </h3>
          <p class="mt-1.5 line-clamp-2 text-sm text-ink-secondary">
            {{ project.subtitle }}
          </p>
          <div class="mt-4 flex flex-wrap gap-1.5">
            <span
              v-for="tech in project.stack.slice(0, 4)"
              :key="tech"
              class="rounded-md border border-subtle bg-canvas px-2 py-0.5 font-mono text-xs text-ink-secondary"
            >
              {{ tech }}
            </span>
          </div>
        </button>
      </div>
    </section>
  </section>
</template>
