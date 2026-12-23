<script setup lang="ts">
import { ArrowLeft, ExternalLink, FileCode2, Github, X } from 'lucide-vue-next'
import { computed, ref, watch } from 'vue'
import { useLocale } from '@/composables/useLocale'
import { getProjects, getTimelineEntries } from '@/data/localized'
import type { ProjectItem } from '@/types/portfolio'

interface Props {
  isOpen: boolean
  initialProjectSlug: string | null
}

const props = defineProps<Props>()

const emit = defineEmits<{
  close: []
}>()

const { locale, t } = useLocale()
const localizedProjects = computed(() => getProjects(locale.value))
const localizedTimeline = computed(() => getTimelineEntries(locale.value))

const activeTab = ref<'projects' | 'timeline'>('projects')
const selectedSlug = ref<string | null>(props.initialProjectSlug)

watch(
  () => [props.isOpen, props.initialProjectSlug] as const,
  ([open, slug]) => {
    if (open) {
      selectedSlug.value = slug
      if (slug) {
        activeTab.value = 'projects'
      }
    }
  },
)

const selectedProject = computed<ProjectItem | null>(() => {
  if (!selectedSlug.value) return null
  return localizedProjects.value.find((p) => p.slug === selectedSlug.value) ?? null
})
</script>

<template>
  <Transition name="modal">
    <div
      v-if="isOpen"
      role="dialog"
      aria-modal="true"
      aria-label="Mur des PR - Projets et Parcours"
      class="fixed inset-0 z-50 flex items-center justify-center bg-[#0b0d12]/80 p-4 backdrop-blur-xs"
      @click.self="emit('close')"
    >
      <div
        class="modal-panel flex max-h-[86vh] w-full max-w-3xl flex-col overflow-hidden rounded-lg border border-[#eef0f5]/12 bg-[#14161b] text-[#f4f5f7] shadow-2xl"
      >
        <div class="flex items-center justify-between border-b border-[#eef0f5]/10 px-5 py-3.5">
          <div class="flex items-center gap-2">
            <button
              type="button"
              class="rounded-md px-3 py-1.5 text-xs font-medium transition-colors"
              :class="
                activeTab === 'projects'
                  ? 'bg-[#ff6b00] text-[#111318]'
                  : 'text-[#b4bccb] hover:bg-[#eef0f5]/8 hover:text-[#f4f5f7]'
              "
              @click="activeTab = 'projects'"
            >
              {{ t('Mur des PR', 'PR Wall') }} ({{ localizedProjects.length }}
              {{ t('projets', 'projects') }})
            </button>
            <button
              type="button"
              class="rounded-md px-3 py-1.5 text-xs font-medium transition-colors"
              :class="
                activeTab === 'timeline'
                  ? 'bg-[#ff6b00] text-[#111318]'
                  : 'text-[#b4bccb] hover:bg-[#eef0f5]/8 hover:text-[#f4f5f7]'
              "
              @click="
                () => {
                  activeTab = 'timeline'
                  selectedSlug = null
                }
              "
            >
              {{ t('Parcours & Formation', 'Background & Education') }}
            </button>
          </div>

          <button
            type="button"
            aria-label="Fermer la fenêtre"
            class="rounded-md p-1.5 text-[#9ca4b4] transition-colors hover:bg-[#eef0f5]/10 hover:text-[#f4f5f7]"
            @click="emit('close')"
          >
            <X class="h-4 w-4" />
          </button>
        </div>

        <div class="min-h-0 flex-1 overflow-y-auto p-5">
          <template v-if="activeTab === 'projects'">
            <div v-if="selectedProject" class="space-y-4">
              <button
                type="button"
                class="inline-flex items-center gap-1.5 text-xs font-medium text-[#ff8533] hover:underline"
                @click="selectedSlug = null"
              >
                <ArrowLeft class="h-3.5 w-3.5" />
                {{ t('Retour à tous les projets', 'Back to all projects') }}
              </button>

              <div>
                <p class="font-mono text-xs text-[#8d96a8]">
                  {{ selectedProject.year }} · {{ selectedProject.context }}
                </p>
                <h2 class="mt-1 text-xl font-semibold text-[#f4f5f7]">
                  {{ selectedProject.title }}
                </h2>
                <p class="mt-1 text-sm text-[#c7cdd9]">
                  {{ selectedProject.subtitle }}
                </p>
              </div>

              <div
                class="rounded-md border border-[#eef0f5]/10 bg-[#1a1e26] p-4 text-sm text-[#d4d9e3]"
              >
                <p>{{ selectedProject.summary }}</p>
                <p class="mt-3 text-xs leading-relaxed text-[#a6aebf]">
                  <span class="font-semibold text-[#f4f5f7]">{{
                    t('Architecture :', 'Architecture:')
                  }}</span>
                  {{ selectedProject.architecture }}
                </p>
              </div>

              <div>
                <p class="font-mono text-[11px] uppercase tracking-wider text-[#8d96a8]">
                  {{ t('Points techniques clés', 'Key technical highlights') }}
                </p>
                <ul class="mt-2 space-y-1.5 text-xs leading-relaxed text-[#cfd5e2]">
                  <li
                    v-for="point in selectedProject.highlights"
                    :key="point"
                    class="flex items-start gap-2"
                  >
                    <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff6b00]" />
                    <span>{{ point }}</span>
                  </li>
                </ul>
              </div>

              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="tech in selectedProject.stack"
                  :key="tech"
                  class="rounded-md border border-[#eef0f5]/12 bg-[#1c2029] px-2.5 py-1 text-xs text-[#e4e7ee]"
                >
                  {{ tech }}
                </span>
              </div>

              <div class="flex flex-wrap gap-2 pt-1">
                <a
                  v-if="selectedProject.repoUrl"
                  :href="selectedProject.repoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 rounded-md bg-[#ff6b00] px-3 py-1.5 text-xs font-medium text-[#111318] transition-colors hover:bg-[#ff8533]"
                >
                  <Github class="h-3.5 w-3.5" />
                  {{ t('Code source GitHub', 'GitHub source') }}
                </a>
                <a
                  v-if="selectedProject.liveUrl"
                  :href="selectedProject.liveUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 rounded-md border border-[#eef0f5]/15 px-3 py-1.5 text-xs font-medium text-[#f4f5f7] hover:bg-[#eef0f5]/8"
                >
                  <ExternalLink class="h-3.5 w-3.5" />
                  {{ t('Démo en ligne', 'Live demo') }}
                </a>
                <a
                  v-if="selectedProject.docsUrl"
                  :href="selectedProject.docsUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 rounded-md border border-[#eef0f5]/15 px-3 py-1.5 text-xs font-medium text-[#f4f5f7] hover:bg-[#eef0f5]/8"
                >
                  <FileCode2 class="h-3.5 w-3.5" />
                  {{ t('Documentation', 'Documentation') }}
                </a>
              </div>
            </div>

            <div v-else class="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                v-for="project in localizedProjects"
                :key="project.id"
                type="button"
                class="flex flex-col justify-between rounded-md border border-[#eef0f5]/10 bg-[#191d25] p-3.5 text-left transition-colors hover:border-[#ff6b00]/60 hover:bg-[#1f242e]"
                @click="selectedSlug = project.slug"
              >
                <div>
                  <div class="flex items-center justify-between gap-2">
                    <span class="font-mono text-[11px] uppercase text-[#ff8533]">
                      {{ project.category }}
                    </span>
                    <span class="font-mono text-[11px] text-[#8d96a8]">{{ project.year }}</span>
                  </div>
                  <h3 class="mt-1 text-sm font-semibold text-[#f4f5f7]">{{ project.title }}</h3>
                  <p class="mt-1 text-xs text-[#a6aebf]">{{ project.subtitle }}</p>
                </div>
                <div class="mt-3 flex flex-wrap gap-1">
                  <span
                    v-for="tech in project.stack.slice(0, 4)"
                    :key="tech"
                    class="rounded bg-[#14161b] px-2 py-0.5 text-[11px] text-[#b4bccb]"
                  >
                    {{ tech }}
                  </span>
                </div>
              </button>
            </div>
          </template>

          <div v-else class="space-y-3">
            <article
              v-for="entry in localizedTimeline"
              :key="entry.id"
              class="rounded-md border border-[#eef0f5]/10 border-l-2 border-l-[#ff6b00] bg-[#191d25] p-4"
            >
              <p class="font-mono text-xs text-[#ff8533]">
                {{ entry.period }} · {{ entry.location }}
              </p>
              <h3 class="mt-1 text-sm font-semibold text-[#f4f5f7]">{{ entry.title }}</h3>
              <p class="text-xs text-[#9ca4b4]">{{ entry.organization }}</p>
              <p class="mt-2 text-xs leading-relaxed text-[#cfd5e2]">{{ entry.summary }}</p>
              <ul class="mt-2 space-y-1 text-xs text-[#a6aebf]">
                <li v-for="item in entry.highlights" :key="item">- {{ item }}</li>
              </ul>
            </article>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 220ms cubic-bezier(0.22, 1, 0.36, 1);
}

.modal-enter-active .modal-panel,
.modal-leave-active .modal-panel {
  transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .modal-panel,
.modal-leave-to .modal-panel {
  transform: translateY(10px) scale(0.98);
}
</style>
