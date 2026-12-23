<script setup lang="ts">
import { ArrowLeft, BookOpen, ExternalLink, Github, Lock } from 'lucide-vue-next'
import LinkedText from '@/components/ide/LinkedText.vue'
import { useLocale } from '@/composables/useLocale'
import { categoryLabelEnMap, categoryLabelFrMap } from '@/data/i18n/en'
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

const { locale, t } = useLocale()

function categoryLabel(cat: ProjectCategory): string {
  return locale.value === 'en' ? (categoryLabelEnMap[cat] ?? cat) : (categoryLabelFrMap[cat] ?? cat)
}
</script>

<template>
  <article class="mx-auto max-w-4xl space-y-8 px-6 py-8">
    <div class="space-y-4 border-b border-hairline pb-6">
      <button
        type="button"
        class="unslop-ease inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
        @click="emit('backToProjects')"
      >
        <ArrowLeft class="h-4 w-4" :stroke-width="1.5" />
        <span>{{ t('Retour à projects/index.md', 'Back to projects/index.md') }}</span>
      </button>

      <div class="flex flex-wrap items-center gap-2 font-mono text-xs">
        <span class="text-accent">{{ categoryLabel(project.category) }}</span>
        <span class="text-ink-muted">·</span>
        <span class="tabular-nums text-ink-secondary">{{ project.year }}</span>
        <span class="text-ink-muted">·</span>
        <span class="text-ink-muted">{{ project.context }}</span>
      </div>

      <div class="space-y-2">
        <h1 class="text-3xl font-medium tracking-[-0.02em] text-ink">
          {{ project.title }}
        </h1>
        <p class="text-base text-ink-secondary">
          {{ project.subtitle }}
        </p>
      </div>

      <div class="flex flex-wrap gap-3 pt-1">
        <a
          v-if="project.repoUrl"
          :href="project.repoUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-primary-highlight unslop-ease inline-flex h-10 items-center gap-2 rounded-lg bg-btn-primary px-4 text-sm font-medium text-btn-primary-ink transition-colors hover:bg-btn-primary-hover"
        >
          <Github class="h-4 w-4" :stroke-width="1.5" />
          <span>{{ t('Voir sur GitHub', 'View on GitHub') }}</span>
        </a>

        <a
          v-if="project.liveUrl"
          :href="project.liveUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="unslop-ease inline-flex h-10 items-center gap-2 rounded-lg border border-hairline bg-raised px-4 text-sm font-medium text-ink transition-colors hover:border-border-hover hover:bg-raised-hover"
        >
          <ExternalLink class="h-4 w-4 text-ink-secondary" :stroke-width="1.5" />
          <span>{{ t('Accéder au site', 'Live site') }}</span>
        </a>

        <a
          v-if="project.docsUrl"
          :href="project.docsUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="unslop-ease inline-flex h-10 items-center gap-2 rounded-lg border border-hairline bg-raised px-4 text-sm font-medium text-ink transition-colors hover:border-border-hover hover:bg-raised-hover"
        >
          <BookOpen class="h-4 w-4 text-ink-secondary" :stroke-width="1.5" />
          <span>{{ t('Documentation technique', 'Technical docs') }}</span>
        </a>

        <span
          v-if="!project.repoUrl && !project.liveUrl && !project.docsUrl"
          class="inline-flex h-10 items-center gap-2 rounded-lg border border-hairline bg-card px-4 font-mono text-xs text-ink-secondary"
        >
          <Lock class="h-4 w-4 text-ink-muted" :stroke-width="1.5" />
          <span>{{
            t(
              'Dépôt privé (livrable de stage validé)',
              'Private repo (delivered internship project)',
            )
          }}</span>
        </span>
      </div>
    </div>

    <section class="space-y-3">
      <h2 class="text-base font-medium text-ink">{{ t('Présentation', 'Overview') }}</h2>
      <p class="text-[15px] leading-relaxed text-ink-secondary">
        <LinkedText
          :text="project.summary"
          :exclude-slug="project.slug"
          @open-project="emit('openProject', $event)"
        />
      </p>
    </section>

    <section class="space-y-3">
      <h2 class="text-base font-medium text-ink">
        {{ t('Architecture technique', 'Technical architecture') }}
      </h2>
      <div
        class="surface-card rounded-xl border border-hairline bg-card p-4 text-sm leading-relaxed text-ink-secondary"
      >
        <LinkedText
          :text="project.architecture"
          :exclude-slug="project.slug"
          @open-project="emit('openProject', $event)"
        />
      </div>
    </section>

    <section class="space-y-3">
      <h2 class="text-base font-medium text-ink">
        {{ t('Points clés & Résultats', 'Key highlights & outcomes') }}
      </h2>
      <ul class="space-y-2.5">
        <li
          v-for="item in project.highlights"
          :key="item"
          class="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
        >
          <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true"></span>
          <LinkedText
            :text="item"
            :exclude-slug="project.slug"
            @open-project="emit('openProject', $event)"
          />
        </li>
      </ul>
    </section>

    <section class="space-y-3">
      <h2 class="text-base font-medium text-ink">{{ t('Stack utilisée', 'Tech stack') }}</h2>
      <div class="flex flex-wrap gap-2">
        <button
          v-for="tech in project.stack"
          :key="tech"
          type="button"
          class="unslop-ease rounded-md border border-hairline bg-card px-3 py-1 font-mono text-xs text-ink-secondary transition-colors hover:border-border-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
          @click="emit('selectTech', tech)"
        >
          {{ tech }}
        </button>
      </div>
    </section>
  </article>
</template>
