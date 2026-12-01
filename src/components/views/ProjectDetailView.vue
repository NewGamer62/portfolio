<script setup lang="ts">
import { ArrowLeft, BookOpen, ExternalLink, Github, Lock } from 'lucide-vue-next'
import type { ProjectItem } from '@/types/portfolio'

interface Props {
  project: ProjectItem
}

defineProps<Props>()

const emit = defineEmits<{
  backToProjects: []
  selectTech: [tech: string]
}>()
</script>

<template>
  <article class="mx-auto max-w-4xl space-y-8 px-6 py-8">
    <div class="space-y-4 border-b border-zinc-800 pb-6">
      <button
        type="button"
        class="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400 hover:text-cyan-400 focus-visible:outline-2 focus-visible:outline-cyan-400"
        @click="emit('backToProjects')"
      >
        <ArrowLeft class="h-3.5 w-3.5" />
        <span>Retour à projects/index.md</span>
      </button>

      <div class="flex flex-wrap items-center gap-2">
        <span
          class="rounded border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-xs uppercase text-cyan-300"
        >
          {{ project.category }}
        </span>
        <span
          class="rounded border border-zinc-800 bg-zinc-950 px-2.5 py-0.5 font-mono text-xs text-zinc-400"
        >
          {{ project.year }}
        </span>
        <span class="font-mono text-xs text-zinc-500">
          {{ project.context }}
        </span>
      </div>

      <div class="space-y-2">
        <h1 class="text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
          {{ project.title }}
        </h1>
        <p class="text-base text-cyan-400">
          {{ project.subtitle }}
        </p>
      </div>

      <div class="flex flex-wrap gap-3 pt-1">
        <a
          v-if="project.repoUrl"
          :href="project.repoUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-950 px-3.5 py-2 text-sm font-medium text-zinc-100 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
        >
          <Github class="h-4 w-4" />
          <span>Voir sur GitHub</span>
        </a>

        <a
          v-if="project.liveUrl"
          :href="project.liveUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-3.5 py-2 text-sm font-semibold text-zinc-950 transition-colors hover:bg-cyan-400"
        >
          <ExternalLink class="h-4 w-4" />
          <span>Accéder au site</span>
        </a>

        <a
          v-if="project.docsUrl"
          :href="project.docsUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-950 px-3.5 py-2 text-sm font-medium text-zinc-100 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
        >
          <BookOpen class="h-4 w-4 text-cyan-400" />
          <span>Documentation technique</span>
        </a>

        <span
          v-if="!project.repoUrl && !project.liveUrl && !project.docsUrl"
          class="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2 font-mono text-xs text-zinc-400"
        >
          <Lock class="h-3.5 w-3.5 text-amber-400" />
          <span>Dépôt privé (livrable de stage validé)</span>
        </span>
      </div>
    </div>

    <section class="space-y-3">
      <h2 class="font-mono text-sm font-semibold text-zinc-200">## Présentation</h2>
      <p class="leading-relaxed text-zinc-300">
        {{ project.summary }}
      </p>
    </section>

    <section class="space-y-3">
      <h2 class="font-mono text-sm font-semibold text-zinc-200">## Architecture technique</h2>
      <div
        class="rounded-lg border border-zinc-800 bg-zinc-950/70 p-4 text-sm leading-relaxed text-zinc-300"
      >
        {{ project.architecture }}
      </div>
    </section>

    <section class="space-y-3">
      <h2 class="font-mono text-sm font-semibold text-zinc-200">## Points clés &amp; Résultats</h2>
      <ul class="space-y-2.5">
        <li
          v-for="item in project.highlights"
          :key="item"
          class="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
        >
          <span
            class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"
            aria-hidden="true"
          ></span>
          <span>{{ item }}</span>
        </li>
      </ul>
    </section>

    <section class="space-y-3">
      <h2 class="font-mono text-sm font-semibold text-zinc-200">## Stack utilisée</h2>
      <div class="flex flex-wrap gap-2">
        <button
          v-for="tech in project.stack"
          :key="tech"
          type="button"
          class="rounded-md border border-zinc-800 bg-zinc-950 px-3 py-1 font-mono text-xs text-zinc-300 transition-colors hover:border-cyan-500/40 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-cyan-400"
          @click="emit('selectTech', tech)"
        >
          {{ tech }}
        </button>
      </div>
    </section>
  </article>
</template>
