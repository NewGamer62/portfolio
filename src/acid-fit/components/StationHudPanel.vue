<script setup lang="ts">
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  FileText,
  FolderKanban,
  Mail,
  X,
} from 'lucide-vue-next'
import { computed } from 'vue'
import type { GymStation } from '@/acid-fit/types/gym'
import { useLocale } from '@/composables/useLocale'
import { getProfile, getProjects, getStackCategories } from '@/data/localized'
import { calculateAge } from '@/utils/age'

interface Props {
  station: GymStation
  expanded: boolean
  mobileSheet?: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  toggleExpanded: []
  openProject: [slug: string]
  openPrWall: []
  openContact: []
}>()

const { locale, t } = useLocale()
const currentProfile = computed(() => getProfile(locale.value))
const currentAge = computed(() => calculateAge(currentProfile.value.birthDate))

const stationStack = computed(() => {
  if (!props.station.stackCategoryId) return null
  return (
    getStackCategories(locale.value).find((cat) => cat.id === props.station.stackCategoryId) ?? null
  )
})

const linkedProjects = computed(() => {
  const all = getProjects(locale.value)
  if (props.station.id === 'pr-wall') {
    return all.filter((p) => p.featured).slice(0, 4)
  }
  return props.station.projectSlugs
    .map((slug) => all.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
})
</script>

<template>
  <aside
    aria-label="Fiche station Acid-Fit"
    class="pointer-events-auto w-full border border-[#eef0f5]/10 bg-[#14161b]/95 text-[#f4f5f7] shadow-xl backdrop-blur-sm"
    :class="
      mobileSheet
        ? 'sheet-panel max-h-[72vh] overflow-y-auto rounded-t-xl border-t-[3px] border-t-[#ff6b00]'
        : 'max-w-[380px] rounded-lg border-l-[3px] border-l-[#ff6b00]'
    "
  >
    <div class="flex items-start justify-between gap-3 px-4 py-3.5">
      <div class="min-w-0">
        <p class="font-mono text-[11px] uppercase tracking-wider text-[#ff6b00]">
          {{ station.machineName }}
        </p>
        <h1 class="mt-0.5 text-base font-semibold leading-snug text-[#f4f5f7]">
          {{ station.skillTitle }}
        </h1>
      </div>

      <button
        type="button"
        :aria-label="
          mobileSheet ? 'Fermer la fiche' : expanded ? 'Réduire la fiche' : 'Déplier la fiche'
        "
        class="shrink-0 rounded-md p-1 text-[#9ca4b4] transition-colors hover:bg-[#eef0f5]/10 hover:text-[#f4f5f7]"
        @click="emit('toggleExpanded')"
      >
        <X v-if="mobileSheet" class="h-4 w-4" />
        <ChevronUp v-else-if="expanded" class="h-4 w-4" />
        <ChevronDown v-else class="h-4 w-4" />
      </button>
    </div>

    <div v-if="expanded" class="border-t border-[#eef0f5]/8 px-4 py-3.5">
      <p class="text-sm font-medium text-[#f4f5f7]">
        {{ station.parallelHeadline }}
      </p>
      <p class="mt-1.5 text-xs leading-relaxed text-[#a6aebf]">
        {{ station.parallelBody }}
      </p>

      <div
        v-if="station.id === 'welcome'"
        class="mt-3.5 space-y-2.5 border-t border-[#eef0f5]/8 pt-3"
      >
        <div class="text-xs text-[#c7cdd9]">
          <p class="font-medium text-[#f4f5f7]">
            {{ currentProfile.name }} · {{ currentAge }} {{ t('ans', 'y/o') }}
          </p>
          <p class="mt-0.5 text-[#a6aebf]">{{ currentProfile.education }}</p>
          <p class="mt-1 font-mono text-[11px] text-[#ff8533]">{{ currentProfile.availability }}</p>
        </div>

        <div class="flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            class="inline-flex items-center gap-1.5 rounded-md bg-[#ff6b00] px-3 py-1.5 text-xs font-medium text-[#111318] transition-colors hover:bg-[#ff8533]"
            @click="emit('openPrWall')"
          >
            <FolderKanban class="h-3.5 w-3.5" />
            {{ t('Voir projets & parcours', 'Projects & timeline') }}
          </button>
          <button
            type="button"
            class="inline-flex items-center gap-1.5 rounded-md border border-[#eef0f5]/15 px-3 py-1.5 text-xs font-medium text-[#f4f5f7] transition-colors hover:border-[#eef0f5]/30 hover:bg-[#eef0f5]/5"
            @click="emit('openContact')"
          >
            <FileText class="h-3.5 w-3.5" />
            {{ t('CV & Contact', 'Resume & Contact') }}
          </button>
        </div>
      </div>

      <div v-if="stationStack" class="mt-3.5 border-t border-[#eef0f5]/8 pt-3">
        <p class="font-mono text-[11px] uppercase tracking-wider text-[#8d96a8]">
          {{ t('Stack du poste', 'Station stack') }}
        </p>
        <ul class="mt-2 flex flex-wrap gap-1.5">
          <li
            v-for="item in stationStack.items"
            :key="item.name"
            :title="item.usage"
            class="rounded-md border border-[#eef0f5]/12 bg-[#1c2029] px-2.5 py-1 text-xs text-[#e4e7ee]"
          >
            {{ item.name }}
          </li>
        </ul>
      </div>

      <div v-if="linkedProjects.length > 0" class="mt-3.5 border-t border-[#eef0f5]/8 pt-3">
        <div class="flex items-center justify-between">
          <p class="font-mono text-[11px] uppercase tracking-wider text-[#8d96a8]">
            {{
              station.id === 'pr-wall'
                ? t('Projets phares', 'Featured projects')
                : t('Preuves concrètes', 'Proof of work')
            }}
          </p>
          <button
            v-if="station.id === 'pr-wall'"
            type="button"
            class="text-xs font-medium text-[#ff8533] hover:underline"
            @click="emit('openPrWall')"
          >
            {{ t('Tout ouvrir', 'Open all') }}
          </button>
        </div>
        <div class="mt-2 space-y-1.5">
          <button
            v-for="project in linkedProjects"
            :key="project.id"
            type="button"
            class="flex w-full items-center justify-between gap-2 rounded-md border border-[#eef0f5]/10 bg-[#191d25] px-2.5 py-2 text-left transition-colors hover:border-[#ff6b00]/60 hover:bg-[#1f242e]"
            @click="emit('openProject', project.slug)"
          >
            <span class="min-w-0">
              <span class="block truncate text-xs font-medium text-[#f4f5f7]">
                {{ project.title }}
              </span>
              <span class="block truncate text-[11px] text-[#969fb0]">
                {{ project.subtitle }}
              </span>
            </span>
            <ArrowUpRight class="h-3.5 w-3.5 shrink-0 text-[#ff6b00]" />
          </button>
        </div>
      </div>

      <div
        v-if="station.id === 'pr-wall'"
        class="mt-3.5 flex flex-wrap gap-2 border-t border-[#eef0f5]/8 pt-3"
      >
        <button
          type="button"
          class="inline-flex items-center gap-1.5 rounded-md bg-[#ff6b00] px-3 py-1.5 text-xs font-medium text-[#111318] transition-colors hover:bg-[#ff8533]"
          @click="emit('openContact')"
        >
          <Mail class="h-3.5 w-3.5" />
          {{ t('Contact & CV PDF', 'Contact & PDF Resume') }}
        </button>
        <button
          type="button"
          class="inline-flex items-center gap-1.5 rounded-md border border-[#eef0f5]/15 px-3 py-1.5 text-xs font-medium text-[#f4f5f7] transition-colors hover:bg-[#eef0f5]/5"
          @click="emit('openPrWall')"
        >
          <FolderKanban class="h-3.5 w-3.5" />
          {{ t('Mur complet & Parcours', 'Full PR Wall & Timeline') }}
        </button>
      </div>
    </div>
  </aside>
</template>
