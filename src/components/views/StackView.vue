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

function levelTextClass(level: 'Quotidien' | 'Avancé' | 'Intermédiaire'): string {
  switch (level) {
    case 'Quotidien':
      return 'text-[#eef0f5]'
    case 'Avancé':
      return 'text-[#a3a9b8]'
    default:
      return 'text-[#767e92]'
  }
}
</script>

<template>
  <section class="mx-auto max-w-5xl space-y-8 px-6 py-8">
    <header class="space-y-2 border-b border-[#eef0f5]/[0.08] pb-6">
      <p class="font-mono text-xs text-[#767e92]">stack.config.ts</p>
      <h1 class="text-3xl font-medium tracking-[-0.02em] text-[#eef0f5]">
        Stack Technique &amp; Compétences
      </h1>
      <p class="text-sm text-[#a3a9b8]">
        Technologies et outils utilisés sur mes SAE de BUT 3, mon stage de BUT 2 et mes projets
        open-source.
      </p>
    </header>

    <div class="space-y-6">
      <section
        v-for="category in stackCategories"
        :key="category.id"
        class="rounded-xl border border-[#eef0f5]/[0.08] bg-[#141822] p-5"
      >
        <div class="mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 class="text-base font-medium text-[#eef0f5]">{{ category.title }}</h2>
          <p class="text-xs text-[#767e92]">{{ category.description }}</p>
        </div>

        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <template v-for="item in category.items" :key="item.name">
            <button
              v-if="matchingProjectCount(item.name) > 0"
              type="button"
              class="unslop-ease group flex flex-col justify-between rounded-lg border border-[#eef0f5]/[0.06] bg-[#0e1118] p-4 text-left transition-colors hover:border-[#eef0f5]/[0.16] hover:bg-[#1c2130] focus-visible:outline-2 focus-visible:outline-[#5b9bff]"
              @click="emit('selectTech', queryFor(item.name))"
            >
              <div>
                <div class="flex items-center justify-between gap-2">
                  <span class="font-mono text-[13px] font-medium text-[#eef0f5]">
                    {{ item.name }}
                  </span>
                  <span class="shrink-0 font-mono text-[11px]" :class="levelTextClass(item.level)">
                    {{ item.level }}
                  </span>
                </div>
                <p class="mt-2 text-xs leading-relaxed text-[#767e92]">
                  {{ item.usage }}
                </p>
              </div>
              <span
                class="unslop-ease mt-3 inline-flex items-center gap-1 font-mono text-xs text-[#5b9bff]"
              >
                <span class="tabular-nums">
                  {{
                    matchingProjectCount(item.name) === 1
                      ? '1 projet'
                      : `${matchingProjectCount(item.name)} projets`
                  }}
                </span>
                <ArrowUpRight class="h-3.5 w-3.5" :stroke-width="1.5" />
              </span>
            </button>

            <div
              v-else
              class="flex flex-col justify-between rounded-lg border border-[#eef0f5]/[0.06] bg-[#0e1118]/70 p-4"
            >
              <div>
                <div class="flex items-center justify-between gap-2">
                  <span class="font-mono text-[13px] font-medium text-[#a3a9b8]">
                    {{ item.name }}
                  </span>
                  <span class="shrink-0 font-mono text-[11px]" :class="levelTextClass(item.level)">
                    {{ item.level }}
                  </span>
                </div>
                <p class="mt-2 text-xs leading-relaxed text-[#767e92]">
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
