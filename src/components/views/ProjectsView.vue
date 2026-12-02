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

const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  ia: 'IA',
  backend: 'Backend',
  fullstack: 'Fullstack',
  mobile: 'Mobile',
  tooling: 'Tooling',
  frontend: 'Frontend',
}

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
    <header class="space-y-4 border-b border-[#eef0f5]/[0.08] pb-6">
      <div class="space-y-1.5">
        <p class="font-mono text-xs text-[#767e92]">projects/index.md</p>
        <h1 class="text-3xl font-medium tracking-[-0.02em] text-[#eef0f5]">
          Études de Cas &amp; Réalisations
        </h1>
        <p class="text-sm text-[#a3a9b8]">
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
          class="unslop-ease h-8 rounded-lg border px-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#5b9bff]"
          :class="
            selectedCategory === cat.id
              ? 'border-[#eef0f5]/[0.16] bg-[#1c2130] text-[#eef0f5]'
              : 'border-[#eef0f5]/[0.08] bg-[#141822] text-[#767e92] hover:border-[#eef0f5]/[0.14] hover:text-[#eef0f5]'
          "
          @click="selectedCategory = cat.id"
        >
          {{ cat.label }}
        </button>

        <button
          v-if="activeTechFilter"
          type="button"
          aria-label="Retirer le filtre technologique"
          class="unslop-ease inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#5b9bff]/40 bg-[#1c2130] px-3 font-mono text-xs text-[#eef0f5] transition-colors hover:border-[#5b9bff]/70 focus-visible:outline-2 focus-visible:outline-[#5b9bff]"
          @click="emit('clearTechFilter')"
        >
          <Filter class="h-3.5 w-3.5 text-[#5b9bff]" :stroke-width="1.5" />
          <span>Techno : {{ activeTechFilter }}</span>
          <X class="h-3.5 w-3.5 text-[#a3a9b8]" :stroke-width="1.5" />
        </button>
      </div>
    </header>

    <div
      v-if="filteredProjects.length === 0"
      class="rounded-xl border border-[#eef0f5]/[0.08] bg-[#141822] p-8 text-center"
    >
      <p class="text-sm text-[#a3a9b8]">
        Aucun projet ne correspond à cette combinaison de filtres.
      </p>
      <button
        type="button"
        class="unslop-ease mt-4 rounded-lg border border-[#eef0f5]/[0.10] bg-[#1c2130] px-3.5 py-2 text-xs font-medium text-[#eef0f5] transition-colors hover:bg-[#23293b]"
        @click="resetFilters"
      >
        Réinitialiser les filtres
      </button>
    </div>

    <div v-if="featuredProjects.length > 0" class="space-y-4">
      <h2 class="text-sm font-medium text-[#a3a9b8] tabular-nums">
        Études de cas phares ({{ featuredProjects.length }})
      </h2>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <button
          v-for="project in featuredProjects"
          :key="project.id"
          type="button"
          class="unslop-ease group flex flex-col justify-between rounded-xl border border-[#eef0f5]/[0.08] bg-[#141822] p-5 text-left transition-colors hover:border-[#eef0f5]/[0.16] hover:bg-[#181d29] focus-visible:outline-2 focus-visible:outline-[#5b9bff]"
          @click="emit('openProject', project.slug)"
        >
          <div>
            <div class="flex items-center justify-between gap-2 font-mono text-xs">
              <span class="text-[#5b9bff]">{{ CATEGORY_LABELS[project.category] }}</span>
              <span class="tabular-nums text-[#767e92]">{{ project.year }}</span>
            </div>

            <h3 class="mt-2.5 text-lg font-medium text-[#eef0f5]">
              {{ project.title }}
            </h3>
            <p class="mt-1 text-sm text-[#a3a9b8]">
              {{ project.subtitle }}
            </p>
            <p class="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#767e92]">
              {{ project.summary }}
            </p>
          </div>

          <div class="mt-5 flex items-end justify-between gap-3 pt-1">
            <div class="flex flex-wrap gap-1.5">
              <span
                v-for="tech in project.stack.slice(0, 5)"
                :key="tech"
                class="rounded-md border border-[#eef0f5]/[0.06] bg-[#0e1118] px-2 py-0.5 font-mono text-xs text-[#a3a9b8]"
              >
                {{ tech }}
              </span>
              <span
                v-if="project.stack.length > 5"
                class="rounded-md border border-[#eef0f5]/[0.06] bg-[#0e1118] px-2 py-0.5 font-mono text-xs tabular-nums text-[#767e92]"
              >
                +{{ project.stack.length - 5 }}
              </span>
            </div>

            <span
              class="unslop-ease inline-flex shrink-0 items-center gap-1 font-mono text-xs text-[#a3a9b8] transition-colors group-hover:text-[#eef0f5]"
            >
              <span>Ouvrir</span>
              <ArrowRight class="h-3.5 w-3.5" :stroke-width="1.5" />
            </span>
          </div>
        </button>
      </div>
    </div>

    <div
      v-if="complementaryProjects.length > 0"
      class="space-y-4 border-t border-[#eef0f5]/[0.08] pt-6"
    >
      <h2 class="text-sm font-medium text-[#a3a9b8] tabular-nums">
        Réalisations complémentaires ({{ complementaryProjects.length }})
      </h2>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <button
          v-for="project in complementaryProjects"
          :key="project.id"
          type="button"
          class="unslop-ease group flex flex-col justify-between rounded-xl border border-[#eef0f5]/[0.06] bg-[#141822]/70 p-5 text-left transition-colors hover:border-[#eef0f5]/[0.14] hover:bg-[#141822] focus-visible:outline-2 focus-visible:outline-[#5b9bff]"
          @click="emit('openProject', project.slug)"
        >
          <div>
            <div class="flex items-center justify-between gap-2 font-mono text-xs">
              <span class="text-[#a3a9b8]">{{ CATEGORY_LABELS[project.category] }}</span>
              <span class="tabular-nums text-[#767e92]">{{ project.year }}</span>
            </div>
            <h3 class="mt-2 text-base font-medium text-[#eef0f5]">
              {{ project.title }}
            </h3>
            <p class="mt-1 text-sm text-[#767e92]">{{ project.subtitle }}</p>
          </div>

          <div class="mt-4 flex flex-wrap gap-1.5">
            <span
              v-for="tech in project.stack"
              :key="tech"
              class="rounded-md border border-[#eef0f5]/[0.06] bg-[#0e1118] px-2 py-0.5 font-mono text-xs text-[#767e92]"
            >
              {{ tech }}
            </span>
          </div>
        </button>
      </div>
    </div>
  </section>
</template>
