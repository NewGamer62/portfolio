<script setup lang="ts">
import { computed } from 'vue'
import LinkedText from '@/components/ide/LinkedText.vue'
import { useLocale } from '@/composables/useLocale'
import { getTimelineEntries } from '@/data/localized'
import type { TimelineEntry } from '@/types/portfolio'

const emit = defineEmits<{
  openProject: [slug: string]
}>()

const { locale, t } = useLocale()
const entries = computed(() => getTimelineEntries(locale.value))

function typeLabel(type: TimelineEntry['type']): string {
  switch (type) {
    case 'experience':
      return t('Expérience', 'Experience')
    case 'formation':
      return t('Formation', 'Education')
    default:
      return 'Open-Source'
  }
}
</script>

<template>
  <section class="mx-auto max-w-4xl space-y-8 px-6 py-8">
    <header class="space-y-2 border-b border-hairline pb-6">
      <p class="font-mono text-xs text-ink-muted">parcours.log</p>
      <h1 class="text-3xl font-medium tracking-[-0.02em] text-ink">
        {{ t('Parcours & Expériences', 'Background & Experience') }}
      </h1>
      <p class="text-sm text-ink-secondary">
        {{
          t(
            "Formation BUT Informatique à l'IUT de Calais, stage SaaS de BUT 2 et initiatives open-source orientées outillage IA.",
            'Computer Science degree at IUT de Calais, Year 2 SaaS internship and open-source AI tooling.',
          )
        }}
      </p>
    </header>

    <ol class="relative space-y-6 border-l border-hairline pl-6">
      <li
        v-for="entry in entries"
        :key="entry.id"
        class="surface-card relative rounded-xl border border-hairline bg-card p-5"
      >
        <span
          class="absolute top-6 -left-[31px] h-2.5 w-2.5 rounded-full border-2 border-canvas bg-accent"
          aria-hidden="true"
        ></span>

        <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <span class="tabular-nums text-accent">{{ entry.period }}</span>
          <span class="rounded-md border border-hairline bg-canvas px-2 py-0.5 text-ink-secondary">
            {{ typeLabel(entry.type) }}
          </span>
        </div>

        <h2 class="mt-2.5 text-lg font-medium text-ink">{{ entry.title }}</h2>
        <p class="text-sm text-ink-secondary">
          <LinkedText :text="entry.organization" @open-project="emit('openProject', $event)" />
          · {{ entry.location }}
        </p>

        <p class="mt-3 text-sm leading-relaxed text-ink-secondary">
          <LinkedText :text="entry.summary" @open-project="emit('openProject', $event)" />
        </p>

        <ul class="mt-3 space-y-1.5">
          <li
            v-for="highlight in entry.highlights"
            :key="highlight"
            class="flex items-start gap-2 text-xs leading-relaxed text-ink-muted"
          >
            <span
              class="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-ink-muted"
              aria-hidden="true"
            ></span>
            <LinkedText :text="highlight" @open-project="emit('openProject', $event)" />
          </li>
        </ul>

        <div class="mt-4 flex flex-wrap gap-1.5">
          <span
            v-for="tech in entry.stack"
            :key="tech"
            class="rounded-md border border-subtle bg-canvas px-2 py-0.5 font-mono text-xs text-ink-secondary"
          >
            {{ tech }}
          </span>
        </div>
      </li>
    </ol>
  </section>
</template>
