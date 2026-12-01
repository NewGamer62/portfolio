<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import { projects } from '@/data/projects'
import { stackCategories } from '@/data/stack'

const emit = defineEmits<{
  selectTech: [tech: string]
}>()

const TECH_QUERY_MAP: Record<string, string> = {
  'TypeScript / Node.js 24': 'TypeScript',
  'Python 3.12': 'Python',
  'C# / .NET 10': '.NET 10',
  'Go (Golang)': 'Go',
  PostgreSQL: 'PostgreSQL',
  'MariaDB / MySQL': 'MariaDB',
  MongoDB: 'MongoDB',
  Redis: 'Redis',
  Neo4j: 'Neo4j',
  'Next.js 14 / React': 'Next.js',
  'React Native (Expo)': 'React Native',
  'Ollama (LLMs locaux)': 'Ollama',
  'Model Context Protocol (MCP)': 'MCP',
  'OpenCV / Astropy': 'OpenCV',
  'Whisper / Mistral API / FFmpeg': 'FFmpeg',
  Gradio: 'Gradio',
  'Docker & Docker Compose': 'Docker',
  'Vitest & Pytest': 'Vitest',
}

function queryFor(name: string): string {
  return TECH_QUERY_MAP[name] ?? name
}

function matchingProjectCount(name: string): number {
  const needle = queryFor(name).toLowerCase()
  return projects.filter((project) =>
    project.stack.some((item) => item.toLowerCase().includes(needle)),
  ).length
}

function levelBadgeClass(level: 'Quotidien' | 'Avancé' | 'Intermédiaire'): string {
  switch (level) {
    case 'Quotidien':
      return 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
    case 'Avancé':
      return 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300'
    default:
      return 'border-zinc-700 bg-zinc-900 text-zinc-400'
  }
}
</script>

<template>
  <section class="mx-auto max-w-5xl space-y-8 px-6 py-8">
    <header class="space-y-2 border-b border-zinc-800 pb-6">
      <p class="font-mono text-xs text-sky-400">stack.config.ts</p>
      <h1 class="text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
        Stack Technique &amp; Compétences
      </h1>
      <p class="text-sm text-zinc-400">
        Technologies et outils utilisés en production sur mes SAE de BUT 3, mon stage de BUT 2 et
        mes projets open-source. Clique sur une brique liée à des projets pour filtrer le catalogue.
      </p>
    </header>

    <div class="space-y-6">
      <section
        v-for="category in stackCategories"
        :key="category.id"
        class="rounded-lg border border-zinc-800 bg-zinc-950/60 p-5"
      >
        <div class="mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 class="text-base font-semibold text-zinc-100">{{ category.title }}</h2>
          <p class="text-xs text-zinc-400">{{ category.description }}</p>
        </div>

        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <template v-for="item in category.items" :key="item.name">
            <button
              v-if="matchingProjectCount(item.name) > 0"
              type="button"
              class="group flex flex-col justify-between rounded-md border border-zinc-800 bg-zinc-900/70 p-3.5 text-left transition-colors hover:border-cyan-500/40 hover:bg-zinc-900 focus-visible:outline-2 focus-visible:outline-cyan-400"
              @click="emit('selectTech', queryFor(item.name))"
            >
              <div>
                <div class="flex items-center justify-between gap-2">
                  <span
                    class="font-mono text-xs font-semibold text-zinc-100 group-hover:text-cyan-300"
                  >
                    {{ item.name }}
                  </span>
                  <span
                    class="shrink-0 rounded border px-1.5 py-0.5 font-mono text-[10px]"
                    :class="levelBadgeClass(item.level)"
                  >
                    {{ item.level }}
                  </span>
                </div>
                <p class="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  {{ item.usage }}
                </p>
              </div>
              <span
                class="mt-2.5 inline-flex items-center gap-1 font-mono text-[11px] text-cyan-400"
              >
                <span>{{ matchingProjectCount(item.name) }} projet(s)</span>
                <ArrowUpRight class="h-3 w-3" />
              </span>
            </button>

            <div
              v-else
              class="flex flex-col justify-between rounded-md border border-zinc-800/80 bg-zinc-900/40 p-3.5"
            >
              <div>
                <div class="flex items-center justify-between gap-2">
                  <span class="font-mono text-xs font-semibold text-zinc-200">
                    {{ item.name }}
                  </span>
                  <span
                    class="shrink-0 rounded border px-1.5 py-0.5 font-mono text-[10px]"
                    :class="levelBadgeClass(item.level)"
                  >
                    {{ item.level }}
                  </span>
                </div>
                <p class="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  {{ item.usage }}
                </p>
              </div>
            </div>
          </template>
        </div>
      </section>
    </div>
  </section>
</template>
