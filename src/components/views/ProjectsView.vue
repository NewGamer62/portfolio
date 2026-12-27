<script setup lang="ts">
import { ArrowRight, Filter, X } from 'lucide-vue-next'
import { computed, ref } from 'vue'
import { useLocale } from '@/composables/useLocale'
import { categoryLabelEnMap, categoryLabelFrMap } from '@/data/i18n/en'
import { getProjects } from '@/data/localized'
import type { ProjectCategory, ProjectItem } from '@/types/portfolio'
import { matchesTechTag } from '@/utils/techMatch'

interface Props {
  activeTechFilter: string | null
}

const props = defineProps<Props>()

const emit = defineEmits<{
  openProject: [slug: string]
  clearTechFilter: []
}>()

const { locale, t } = useLocale()
const selectedCategory = ref<'all' | ProjectCategory>('all')

const categories = computed<{ id: 'all' | ProjectCategory; label: string }[]>(() => [
  { id: 'all', label: t('Tous', 'All') },
  { id: 'ia', label: t('IA', 'AI') },
  { id: 'backend', label: 'Backend' },
  { id: 'fullstack', label: 'Fullstack' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'tooling', label: t('Tooling', 'Tooling') },
  { id: 'frontend', label: 'Frontend' },
])

function categoryLabel(cat: ProjectCategory): string {
  return locale.value === 'en' ? (categoryLabelEnMap[cat] ?? cat) : (categoryLabelFrMap[cat] ?? cat)
}

function matchesTech(project: ProjectItem, techFilter: string): boolean {
  return project.stack.some((item) => matchesTechTag(item, techFilter))
}

const filteredProjects = computed(() =>
  getProjects(locale.value).filter((project) => {
    const categoryOk =
      selectedCategory.value === 'all' || project.category === selectedCategory.value
    const techOk = !props.activeTechFilter || matchesTech(project, props.activeTechFilter)
    return categoryOk && techOk
  }),
)

const featuredProjects = computed(() =>
  filteredProjects.value.filter((project) => project.featured),
)

const complementaryProjects = computed(() =>
  filteredProjects.value.filter((project) => !project.featured),
)

function resetFilters(): void {
  selectedCategory.value = 'all'
  emit('clearTechFilter')
}
</script>

<template>
  <section class="mx-auto max-w-5xl space-y-8 px-6 py-8">
    <header class="space-y-4 border-b border-hairline pb-6">
      <div class="space-y-1.5">
        <p class="font-mono text-xs text-ink-muted">projects/index.md</p>
        <h1 class="text-3xl font-medium tracking-[-0.02em] text-ink">
          {{ t('Études de Cas & Réalisations', 'Case Studies & Projects') }}
        </h1>
        <p class="text-sm text-ink-secondary">
          {{
            t(
              '8 projets phares sélectionnés et 4 réalisations complémentaires, issus de mes SAE de BUT 3, de mon stage de BUT 2 et de mes outils open-source.',
              '8 featured case studies and 4 additional builds from my CS Year 3 capstones, Year 2 internship and open-source tooling.',
            )
          }}
        </p>
      </div>

      <div
        class="flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filtrer par catégorie"
      >
        <button
          v-for="cat in categories"
          :key="cat.id"
          type="button"
          :aria-pressed="selectedCategory === cat.id"
          class="unslop-ease h-8 rounded-lg border px-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-accent"
          :class="
            selectedCategory === cat.id
              ? 'border-strong bg-raised text-ink'
              : 'border-hairline bg-card text-ink-muted hover:border-strong hover:text-ink'
          "
          @click="selectedCategory = cat.id"
        >
          {{ cat.label }}
        </button>

        <button
          v-if="activeTechFilter"
          type="button"
          aria-label="Retirer le filtre technologique"
          class="unslop-ease inline-flex h-8 items-center gap-1.5 rounded-lg border border-accent/40 bg-raised px-3 font-mono text-xs text-ink transition-colors hover:border-accent/70 focus-visible:outline-2 focus-visible:outline-accent"
          @click="emit('clearTechFilter')"
        >
          <Filter class="h-3.5 w-3.5 text-accent" :stroke-width="1.5" />
          <span>Techno : {{ activeTechFilter }}</span>
          <X class="h-3.5 w-3.5 text-ink-secondary" :stroke-width="1.5" />
        </button>
      </div>
    </header>

    <div
      v-if="filteredProjects.length === 0"
      class="surface-card rounded-xl border border-hairline bg-card p-8 text-center"
    >
      <p class="text-sm text-ink-secondary">
        {{
          t(
            'Aucun projet ne correspond à cette combinaison de filtres.',
            'No projects match this filter combination.',
          )
        }}
      </p>
      <button
        type="button"
        class="unslop-ease mt-4 rounded-lg border border-hairline bg-raised px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:bg-raised-hover"
        @click="resetFilters"
      >
        {{ t('Réinitialiser les filtres', 'Reset filters') }}
      </button>
    </div>

    <div v-if="featuredProjects.length > 0" class="space-y-4">
      <h2 class="text-sm font-medium text-ink-secondary tabular-nums">
        {{ t('Études de cas phares', 'Featured case studies') }} ({{ featuredProjects.length }})
      </h2>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <button
          v-for="project in featuredProjects"
          :key="project.id"
          type="button"
          class="surface-card unslop-ease group flex flex-col justify-between rounded-xl border border-hairline bg-card p-5 text-left transition-colors hover:border-strong hover:bg-card-hover focus-visible:outline-2 focus-visible:outline-accent"
          @click="emit('openProject', project.slug)"
        >
          <div>
            <div class="flex items-center justify-between gap-2 font-mono text-xs">
              <span class="text-accent">{{ categoryLabel(project.category) }}</span>
              <span class="tabular-nums text-ink-muted">{{ project.year }}</span>
            </div>

            <h3 class="mt-2.5 text-lg font-medium text-ink">
              {{ project.title }}
            </h3>
            <p class="mt-1 text-sm text-ink-secondary">
              {{ project.subtitle }}
            </p>
            <p class="mt-2.5 line-clamp-3 text-sm leading-relaxed text-ink-muted">
              {{ project.summary }}
            </p>
          </div>

          <div class="mt-5 flex items-end justify-between gap-3 pt-1">
            <div class="flex flex-wrap gap-1.5">
              <span
                v-for="tech in project.stack.slice(0, 5)"
                :key="tech"
                class="rounded-md border border-subtle bg-canvas px-2 py-0.5 font-mono text-xs text-ink-secondary"
              >
                {{ tech }}
              </span>
              <span
                v-if="project.stack.length > 5"
                class="rounded-md border border-subtle bg-canvas px-2 py-0.5 font-mono text-xs tabular-nums text-ink-muted"
              >
                +{{ project.stack.length - 5 }}
              </span>
            </div>

            <span
              class="unslop-ease inline-flex shrink-0 items-center gap-1 font-mono text-xs text-ink-secondary transition-colors group-hover:text-ink"
            >
              <span>{{ t('Ouvrir', 'Open') }}</span>
              <ArrowRight class="h-3.5 w-3.5" :stroke-width="1.5" />
            </span>
          </div>
        </button>
      </div>
    </div>

    <div v-if="complementaryProjects.length > 0" class="space-y-4 border-t border-hairline pt-6">
      <h2 class="text-sm font-medium text-ink-secondary tabular-nums">
        {{ t('Réalisations complémentaires', 'Additional projects') }} ({{
          complementaryProjects.length
        }})
      </h2>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <button
          v-for="project in complementaryProjects"
          :key="project.id"
          type="button"
          class="surface-card unslop-ease group flex flex-col justify-between rounded-xl border border-subtle bg-card/70 p-5 text-left transition-colors hover:border-strong hover:bg-card focus-visible:outline-2 focus-visible:outline-accent"
          @click="emit('openProject', project.slug)"
        >
          <div>
            <div class="flex items-center justify-between gap-2 font-mono text-xs">
              <span class="text-ink-secondary">{{ categoryLabel(project.category) }}</span>
              <span class="tabular-nums text-ink-muted">{{ project.year }}</span>
            </div>
            <h3 class="mt-2 text-base font-medium text-ink">
              {{ project.title }}
            </h3>
            <p class="mt-1 text-sm text-ink-muted">{{ project.subtitle }}</p>
          </div>

          <div class="mt-4 flex flex-wrap gap-1.5">
            <span
              v-for="tech in project.stack"
              :key="tech"
              class="rounded-md border border-subtle bg-canvas px-2 py-0.5 font-mono text-xs text-ink-muted"
            >
              {{ tech }}
            </span>
          </div>
        </button>
      </div>
    </div>
  </section>
</template>
