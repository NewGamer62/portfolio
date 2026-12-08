<script setup lang="ts">
import LinkedText from '@/components/ide/LinkedText.vue'
import { timelineEntries } from '@/data/timeline'
import type { TimelineEntry } from '@/types/portfolio'

const emit = defineEmits<{
  openProject: [slug: string]
}>()

function typeLabel(type: TimelineEntry['type']): string {
  switch (type) {
    case 'experience':
      return 'Expérience'
    case 'formation':
      return 'Formation'
    default:
      return 'Open-Source'
  }
}
</script>

<template>
  <section class="mx-auto max-w-4xl space-y-8 px-6 py-8">
    <header class="space-y-2 border-b border-[#eef0f5]/[0.08] pb-6">
      <p class="font-mono text-xs text-[#767e92]">parcours.log</p>
      <h1 class="text-3xl font-medium tracking-[-0.02em] text-[#eef0f5]">
        Parcours &amp; Expériences
      </h1>
      <p class="text-sm text-[#a3a9b8]">
        Formation BUT Informatique à l'IUT de Calais, stage SaaS de BUT 2 et initiatives open-source
        orientées outillage IA.
      </p>
    </header>

    <ol class="relative space-y-6 border-l border-[#eef0f5]/[0.10] pl-6">
      <li
        v-for="entry in timelineEntries"
        :key="entry.id"
        class="relative rounded-xl border border-[#eef0f5]/[0.08] bg-[#141822] p-5"
      >
        <span
          class="absolute top-6 -left-[31px] h-2.5 w-2.5 rounded-full border-2 border-[#0e1118] bg-[#5b9bff]"
          aria-hidden="true"
        ></span>

        <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <span class="tabular-nums text-[#5b9bff]">{{ entry.period }}</span>
          <span
            class="rounded-md border border-[#eef0f5]/[0.08] bg-[#0e1118] px-2 py-0.5 text-[#a3a9b8]"
          >
            {{ typeLabel(entry.type) }}
          </span>
        </div>

        <h2 class="mt-2.5 text-lg font-medium text-[#eef0f5]">{{ entry.title }}</h2>
        <p class="text-sm text-[#a3a9b8]">
          <LinkedText :text="entry.organization" @open-project="emit('openProject', $event)" />
          · {{ entry.location }}
        </p>

        <p class="mt-3 text-sm leading-relaxed text-[#a3a9b8]">
          <LinkedText :text="entry.summary" @open-project="emit('openProject', $event)" />
        </p>

        <ul class="mt-3 space-y-1.5">
          <li
            v-for="highlight in entry.highlights"
            :key="highlight"
            class="flex items-start gap-2 text-xs leading-relaxed text-[#767e92]"
          >
            <span
              class="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#767e92]"
              aria-hidden="true"
            ></span>
            <LinkedText :text="highlight" @open-project="emit('openProject', $event)" />
          </li>
        </ul>

        <div class="mt-4 flex flex-wrap gap-1.5">
          <span
            v-for="tech in entry.stack"
            :key="tech"
            class="rounded-md border border-[#eef0f5]/[0.06] bg-[#0e1118] px-2 py-0.5 font-mono text-xs text-[#a3a9b8]"
          >
            {{ tech }}
          </span>
        </div>
      </li>
    </ol>
  </section>
</template>
