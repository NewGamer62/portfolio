<script setup lang="ts">
import { ArrowRight, Download, FolderGit2, Mail, MapPin } from 'lucide-vue-next'
import { computed } from 'vue'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import type { IdeFileId } from '@/types/ide'
import { calculateAge } from '@/utils/age'

const emit = defineEmits<{
  openFile: [fileId: IdeFileId]
}>()

const age = computed(() => calculateAge(profile.birthDate))
const featuredHighlights = computed(() => projects.filter((p) => p.featured).slice(0, 4))
</script>

<template>
  <section class="mx-auto max-w-4xl space-y-10 px-6 py-8">
    <header class="space-y-5 border-b border-zinc-800 pb-8">
      <div class="flex flex-wrap items-center gap-2.5">
        <span
          class="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300"
        >
          <span class="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true"></span>
          {{ profile.availability }}
        </span>
        <span
          class="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 font-mono text-xs text-zinc-400"
        >
          <MapPin class="h-3.5 w-3.5 text-zinc-500" />
          {{ profile.location }} · {{ age }} ans
        </span>
      </div>

      <div class="space-y-2">
        <h1 class="text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
          {{ profile.name }}
        </h1>
        <p class="text-lg font-medium text-cyan-400">
          {{ profile.role }}
        </p>
        <p class="text-sm text-zinc-400">
          {{ profile.education }}
        </p>
      </div>

      <p class="max-w-3xl text-base leading-relaxed text-zinc-300">
        {{ profile.bio }}
      </p>

      <div class="flex flex-wrap gap-3 pt-1">
        <button
          type="button"
          class="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-cyan-400 focus-visible:outline-2 focus-visible:outline-cyan-300"
          @click="emit('openFile', 'projects')"
        >
          <FolderGit2 class="h-4 w-4" />
          <span>Explorer les projets</span>
          <ArrowRight class="h-4 w-4" />
        </button>

        <a
          :href="profile.cvPdfUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-600 hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-cyan-400"
        >
          <Download class="h-4 w-4 text-cyan-400" />
          <span>Télécharger le CV (PDF)</span>
        </a>

        <button
          type="button"
          class="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:bg-zinc-900 focus-visible:outline-2 focus-visible:outline-cyan-400"
          @click="emit('openFile', 'contact')"
        >
          <Mail class="h-4 w-4 text-zinc-400" />
          <span>Me contacter</span>
        </button>
      </div>
    </header>

    <section aria-label="Repères techniques" class="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <div class="rounded-lg border border-zinc-800 bg-zinc-900/60 p-4">
        <div class="font-mono text-2xl font-bold text-zinc-100">8</div>
        <div class="mt-1 text-xs text-zinc-400">Études de cas phares</div>
      </div>
      <div class="rounded-lg border border-zinc-800 bg-zinc-900/60 p-4">
        <div class="font-mono text-2xl font-bold text-zinc-100">5</div>
        <div class="mt-1 text-xs text-zinc-400">Pôles techniques</div>
      </div>
      <div class="rounded-lg border border-zinc-800 bg-zinc-900/60 p-4">
        <div class="font-mono text-2xl font-bold text-cyan-400">203</div>
        <div class="mt-1 text-xs text-zinc-400">Tests pytest sur NaturSQL</div>
      </div>
      <div class="rounded-lg border border-zinc-800 bg-zinc-900/60 p-4">
        <div class="font-mono text-2xl font-bold text-emerald-400">100/100</div>
        <div class="mt-1 text-xs text-zinc-400">Score Repo-Doctor MCP</div>
      </div>
    </section>

    <section class="space-y-4">
      <div class="flex items-center justify-between">
        <h2 class="text-lg font-semibold text-zinc-100">Sélection de projets phares</h2>
        <button
          type="button"
          class="font-mono text-xs text-cyan-400 hover:text-cyan-300 hover:underline"
          @click="emit('openFile', 'projects')"
        >
          Voir tous les projets ->
        </button>
      </div>

      <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
        <button
          v-for="project in featuredHighlights"
          :key="project.id"
          type="button"
          class="group rounded-lg border border-zinc-800 bg-zinc-900/50 p-5 text-left transition-colors hover:border-cyan-500/40 hover:bg-zinc-900 focus-visible:outline-2 focus-visible:outline-cyan-400"
          @click="emit('openFile', `project:${project.slug}`)"
        >
          <div class="flex items-center justify-between gap-2">
            <span class="font-mono text-xs uppercase text-cyan-400">{{ project.category }}</span>
            <span class="font-mono text-xs text-zinc-500">{{ project.year }}</span>
          </div>
          <h3 class="mt-2 text-base font-semibold text-zinc-100 group-hover:text-cyan-300">
            {{ project.title }}
          </h3>
          <p class="mt-1.5 line-clamp-2 text-sm text-zinc-400">
            {{ project.subtitle }}
          </p>
          <div class="mt-3 flex flex-wrap gap-1.5">
            <span
              v-for="tech in project.stack.slice(0, 4)"
              :key="tech"
              class="rounded border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
            >
              {{ tech }}
            </span>
          </div>
        </button>
      </div>
    </section>
  </section>
</template>
