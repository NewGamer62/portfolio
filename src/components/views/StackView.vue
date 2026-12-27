<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import { computed } from 'vue'
import { useLocale } from '@/composables/useLocale'
import { stackLevelEnMap } from '@/data/i18n/en'
import { getStackCategories } from '@/data/localized'
import { projects } from '@/data/projects'
import { matchesTechTag } from '@/utils/techMatch'

const emit = defineEmits<{
  selectTech: [tech: string]
}>()

const { locale, t } = useLocale()
const localizedStack = computed(() => getStackCategories(locale.value))

function levelLabel(level: 'Quotidien' | 'Avancé' | 'Intermédiaire'): string {
  return locale.value === 'en' ? (stackLevelEnMap[level] ?? level) : level
}

const TECH_QUERY_MAP: Record<string, string> = {
  'TypeScript / Node.js 24': 'TypeScript',
  'Python 3.12': 'Python',
  'C# / .NET 10': '.NET 10',
  'Go (Golang)': 'Go',
  'Dart / C / C++': 'Dart',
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
  const query = queryFor(name)
  return projects.filter((project) => project.stack.some((item) => matchesTechTag(item, query)))
    .length
}

function levelTextClass(level: 'Quotidien' | 'Avancé' | 'Intermédiaire'): string {
  switch (level) {
    case 'Quotidien':
      return 'text-ink'
    case 'Avancé':
      return 'text-ink-secondary'
    default:
      return 'text-ink-muted'
  }
}
</script>

<template>
  <section class="mx-auto max-w-5xl space-y-8 px-6 py-8">
    <header class="space-y-2 border-b border-hairline pb-6">
      <p class="font-mono text-xs text-ink-muted">stack.config.ts</p>
      <h1 class="text-3xl font-medium tracking-[-0.02em] text-ink">
        {{ t('Stack Technique & Compétences', 'Tech Stack & Skills') }}
      </h1>
      <p class="text-sm text-ink-secondary">
        {{
          t(
            'Technologies et outils utilisés sur mes SAE de BUT 3, mon stage de BUT 2 et mes projets open-source.',
            'Technologies and tools used across my Year 3 CS capstones, Year 2 internship and open-source projects.',
          )
        }}
      </p>
    </header>

    <div class="space-y-6">
      <section
        v-for="category in localizedStack"
        :key="category.id"
        class="surface-card rounded-xl border border-hairline bg-card p-5"
      >
        <div class="mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 class="text-base font-medium text-ink">{{ category.title }}</h2>
          <p class="text-xs text-ink-muted">{{ category.description }}</p>
        </div>

        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <template v-for="item in category.items" :key="item.name">
            <button
              v-if="matchingProjectCount(item.name) > 0"
              type="button"
              class="unslop-ease group flex flex-col justify-between rounded-lg border border-subtle bg-canvas p-4 text-left transition-colors hover:border-strong hover:bg-raised focus-visible:outline-2 focus-visible:outline-accent"
              @click="emit('selectTech', queryFor(item.name))"
            >
              <div>
                <div class="flex items-center justify-between gap-2">
                  <span class="font-mono text-[13px] font-medium text-ink">
                    {{ item.name }}
                  </span>
                  <span class="shrink-0 font-mono text-[11px]" :class="levelTextClass(item.level)">
                    {{ levelLabel(item.level) }}
                  </span>
                </div>
                <p class="mt-2 text-xs leading-relaxed text-ink-muted">
                  {{ item.usage }}
                </p>
              </div>
              <span
                class="unslop-ease mt-3 inline-flex items-center gap-1 font-mono text-xs text-accent"
              >
                <span class="tabular-nums">
                  {{
                    matchingProjectCount(item.name) === 1
                      ? t('1 projet', '1 project')
                      : `${matchingProjectCount(item.name)} ${t('projets', 'projects')}`
                  }}
                </span>
                <ArrowUpRight class="h-3.5 w-3.5" :stroke-width="1.5" />
              </span>
            </button>

            <div
              v-else
              class="flex flex-col justify-between rounded-lg border border-subtle bg-canvas/70 p-4"
            >
              <div>
                <div class="flex items-center justify-between gap-2">
                  <span class="font-mono text-[13px] font-medium text-ink-secondary">
                    {{ item.name }}
                  </span>
                  <span class="shrink-0 font-mono text-[11px]" :class="levelTextClass(item.level)">
                    {{ levelLabel(item.level) }}
                  </span>
                </div>
                <p class="mt-2 text-xs leading-relaxed text-ink-muted">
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
