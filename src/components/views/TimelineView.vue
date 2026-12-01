<script setup lang="ts">
import { timelineEntries } from '@/data/timeline'
import type { TimelineEntry } from '@/types/portfolio'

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

function typeBadgeClass(type: TimelineEntry['type']): string {
  switch (type) {
    case 'experience':
      return 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
    case 'formation':
      return 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300'
    default:
      return 'border-amber-500/30 bg-amber-500/10 text-amber-300'
  }
}
</script>

<template>
  <section class="mx-auto max-w-4xl space-y-8 px-6 py-8">
    <header class="space-y-2 border-b border-zinc-800 pb-6">
      <p class="font-mono text-xs text-amber-400">parcours.log</p>
      <h1 class="text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
        Parcours &amp; Expériences
      </h1>
      <p class="text-sm text-zinc-400">
        Formation BUT Informatique à l'IUT de Calais, stage SaaS de BUT 2 et initiatives open-source
        orientées outillage IA.
      </p>
    </header>

    <ol class="relative space-y-6 border-l border-zinc-800 pl-6">
      <li
        v-for="entry in timelineEntries"
        :key="entry.id"
        class="relative rounded-lg border border-zinc-800 bg-zinc-950/70 p-5"
      >
        <span
          class="absolute top-6 -left-[31px] h-3 w-3 rounded-full border-2 border-zinc-900 bg-cyan-400"
          aria-hidden="true"
        ></span>

        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="font-mono text-xs font-medium text-cyan-400">{{ entry.period }}</span>
          <span
            class="rounded border px-2 py-0.5 font-mono text-[11px]"
            :class="typeBadgeClass(entry.type)"
          >
            {{ typeLabel(entry.type) }}
          </span>
        </div>

        <h2 class="mt-2 text-lg font-semibold text-zinc-100">{{ entry.title }}</h2>
        <p class="text-sm text-zinc-400">{{ entry.organization }} · {{ entry.location }}</p>

        <p class="mt-3 text-sm leading-relaxed text-zinc-300">
          {{ entry.summary }}
        </p>

        <ul class="mt-3 space-y-1.5">
          <li
            v-for="highlight in entry.highlights"
            :key="highlight"
            class="flex items-start gap-2 text-xs leading-relaxed text-zinc-400"
          >
            <span
              class="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-zinc-500"
              aria-hidden="true"
            ></span>
            <span>{{ highlight }}</span>
          </li>
        </ul>

        <div class="mt-4 flex flex-wrap gap-1.5">
          <span
            v-for="tech in entry.stack"
            :key="tech"
            class="rounded border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
          >
            {{ tech }}
          </span>
        </div>
      </li>
    </ol>
  </section>
</template>
