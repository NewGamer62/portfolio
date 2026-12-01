<script setup lang="ts">
import { ArrowRight, Filter, X } from 'lucide-vue-next'
import { computed, ref } from 'vue'
import { projects } from '@/data/projects'
import type { ProjectCategory, ProjectItem } from '@/types/portfolio'

interface Props {
  activeTechFilter: string | null
}

const props = defineProps<Props>()

const emit = defineEmits<{
  openProject: [slug: string]
  clearTechFilter: []
}>()

const selectedCategory = ref<'all' | ProjectCategory>('all')

const categories: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'Tous' },
  { id: 'ia', label: 'IA' },
  { id: 'backend', label: 'Backend' },
  { id: 'fullstack', label: 'Fullstack' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'tooling', label: 'Tooling' },
  { id: 'frontend', label: 'Frontend' },
]

function matchesTech(project: ProjectItem, techFilter: string): boolean {
  const needle = techFilter.toLowerCase()
  return project.stack.some((item) => item.toLowerCase().includes(needle))
}

const filteredProjects = computed(() =>
  projects.filter((project) => {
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
    <header class="space-y-4 border-b border-zinc-800 pb-6">
      <div class="space-y-1.5">
        <p class="font-mono text-xs text-cyan-400">projects/index.md</p>
        <h1 class="text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
          Études de Cas &amp; Réalisations
        </h1>
        <p class="text-sm text-zinc-400">
          8 projets phares sélectionnés et 2 réalisations complémentaires, issus de mes SAE de BUT
          3, de mon stage de BUT 2 et de mes outils open-source.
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
          class="rounded-md border px-3 py-1.5 font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-cyan-400"
          :class="
            selectedCategory === cat.id
              ? 'border-cyan-500/50 bg-cyan-500/15 text-cyan-300'
              : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
          "
          @click="selectedCategory = cat.id"
        >
          {{ cat.label }}
        </button>

        <button
          v-if="activeTechFilter"
          type="button"
          aria-label="Retirer le filtre technologique"
          class="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 font-mono text-xs text-emerald-300 hover:bg-emerald-500/20 focus-visible:outline-2 focus-visible:outline-cyan-400"
          @click="emit('clearTechFilter')"
        >
          <Filter class="h-3 w-3" />
          <span>Techno : {{ activeTechFilter }}</span>
          <X class="h-3.5 w-3.5" />
        </button>
      </div>
    </header>

    <div
      v-if="filteredProjects.length === 0"
      class="rounded-lg border border-zinc-800 bg-zinc-950/60 p-8 text-center"
    >
      <p class="text-sm text-zinc-300">
        Aucun projet ne correspond à cette combinaison de filtres.
      </p>
      <button
        type="button"
        class="mt-4 rounded-md border border-zinc-700 bg-zinc-900 px-3 py-1.5 font-mono text-xs text-cyan-300 hover:bg-zinc-800"
        @click="resetFilters"
      >
        Réinitialiser les filtres
      </button>
    </div>

    <div v-if="featuredProjects.length > 0" class="space-y-4">
      <h2 class="font-mono text-xs font-semibold tracking-wider text-zinc-400 uppercase">
        Études de cas phares ({{ featuredProjects.length }})
      </h2>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <button
          v-for="project in featuredProjects"
          :key="project.id"
          type="button"
          class="group flex flex-col justify-between rounded-lg border border-zinc-800 bg-zinc-950/70 p-5 text-left transition-colors hover:border-cyan-500/40 hover:bg-zinc-900/90 focus-visible:outline-2 focus-visible:outline-cyan-400"
          @click="emit('openProject', project.slug)"
        >
          <div>
            <div class="flex items-center justify-between gap-2">
              <span class="font-mono text-xs uppercase text-cyan-400">{{ project.category }}</span>
              <span class="font-mono text-xs text-zinc-500">{{ project.year }}</span>
            </div>

            <h3 class="mt-2 text-lg font-semibold text-zinc-100 group-hover:text-cyan-300">
              {{ project.title }}
            </h3>
            <p class="mt-1 text-sm font-medium text-zinc-300">
              {{ project.subtitle }}
            </p>
            <p class="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-400">
              {{ project.summary }}
            </p>
          </div>

          <div class="mt-4 flex items-end justify-between gap-3 pt-2">
            <div class="flex flex-wrap gap-1.5">
              <span
                v-for="tech in project.stack.slice(0, 5)"
                :key="tech"
                class="rounded border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
              >
                {{ tech }}
              </span>
              <span
                v-if="project.stack.length > 5"
                class="rounded border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-zinc-500"
              >
                +{{ project.stack.length - 5 }}
              </span>
            </div>

            <span
              class="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-cyan-400 group-hover:translate-x-0.5 transition-transform"
            >
              <span>Ouvrir</span>
              <ArrowRight class="h-3.5 w-3.5" />
            </span>
          </div>
        </button>
      </div>
    </div>

    <div v-if="complementaryProjects.length > 0" class="space-y-4 border-t border-zinc-800 pt-6">
      <h2 class="font-mono text-xs font-semibold tracking-wider text-zinc-400 uppercase">
        Réalisations complémentaires ({{ complementaryProjects.length }})
      </h2>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <button
          v-for="project in complementaryProjects"
          :key="project.id"
          type="button"
          class="group flex flex-col justify-between rounded-lg border border-zinc-800/80 bg-zinc-950/40 p-4 text-left transition-colors hover:border-zinc-700 hover:bg-zinc-900/70 focus-visible:outline-2 focus-visible:outline-cyan-400"
          @click="emit('openProject', project.slug)"
        >
          <div>
            <div class="flex items-center justify-between gap-2">
              <span class="font-mono text-xs uppercase text-zinc-400">{{ project.category }}</span>
              <span class="font-mono text-xs text-zinc-500">{{ project.year }}</span>
            </div>
            <h3 class="mt-1.5 text-base font-semibold text-zinc-100 group-hover:text-cyan-300">
              {{ project.title }}
            </h3>
            <p class="mt-1 text-sm text-zinc-400">{{ project.subtitle }}</p>
          </div>

          <div class="mt-3 flex flex-wrap gap-1.5">
            <span
              v-for="tech in project.stack"
              :key="tech"
              class="rounded border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-zinc-400"
            >
              {{ tech }}
            </span>
          </div>
        </button>
      </div>
    </div>
  </section>
</template>
