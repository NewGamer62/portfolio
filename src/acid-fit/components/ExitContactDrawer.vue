<script setup lang="ts">
import { Check, Copy, ExternalLink, FileText, Github, Linkedin, Mail, X } from 'lucide-vue-next'
import { computed, ref } from 'vue'
import { useLocale } from '@/composables/useLocale'
import { getProfile } from '@/data/localized'

interface Props {
  isOpen: boolean
}

defineProps<Props>()

const emit = defineEmits<{
  close: []
}>()

const { locale, t } = useLocale()
const currentProfile = computed(() => getProfile(locale.value))

const copied = ref(false)

async function copyEmail(): Promise<void> {
  try {
    await navigator.clipboard.writeText(currentProfile.value.email)
    copied.value = true
    window.setTimeout(() => {
      copied.value = false
    }, 2200)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <Transition name="modal">
    <div
      v-if="isOpen"
      role="dialog"
      aria-modal="true"
      aria-label="Contact et CV PDF"
      class="fixed inset-0 z-50 flex items-center justify-center bg-[#0b0d12]/80 p-4 backdrop-blur-xs"
      @click.self="emit('close')"
    >
      <div
        class="modal-panel w-full max-w-md rounded-lg border border-[#eef0f5]/12 border-t-[3px] border-t-[#ff6b00] bg-[#14161b] p-5 text-[#f4f5f7] shadow-2xl"
      >
        <div class="flex items-start justify-between gap-3">
          <div>
            <p class="font-mono text-xs uppercase tracking-wider text-[#ff6b00]">
              {{ t('Comptoir Sortie · Acid-Fit', 'Exit Counter · Acid-Fit') }}
            </p>
            <h2 class="mt-1 text-lg font-semibold">{{ currentProfile.name }}</h2>
            <p class="mt-0.5 text-xs text-[#a6aebf]">{{ currentProfile.availability }}</p>
          </div>
          <button
            type="button"
            aria-label="Fermer le panneau contact"
            class="rounded-md p-1.5 text-[#9ca4b4] hover:bg-[#eef0f5]/10 hover:text-[#f4f5f7]"
            @click="emit('close')"
          >
            <X class="h-4 w-4" />
          </button>
        </div>

        <div class="mt-4 rounded-md border border-[#eef0f5]/10 bg-[#191d25] p-3">
          <p class="font-mono text-[11px] uppercase text-[#8d96a8]">
            {{ t('Email direct', 'Direct email') }}
          </p>
          <div class="mt-1.5 flex items-center justify-between gap-2">
            <a
              :href="`mailto:${currentProfile.email}`"
              class="truncate font-mono text-xs text-[#f4f5f7] hover:text-[#ff8533]"
            >
              {{ currentProfile.email }}
            </a>
            <button
              type="button"
              class="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#eef0f5]/15 px-2.5 py-1 text-xs text-[#e4e7ee] hover:bg-[#eef0f5]/8"
              @click="copyEmail"
            >
              <Check v-if="copied" class="h-3.5 w-3.5 text-emerald-400" />
              <Copy v-else class="h-3.5 w-3.5" />
              {{ copied ? t('Copié', 'Copied') : t('Copier', 'Copy') }}
            </button>
          </div>
        </div>

        <div class="mt-4 space-y-2">
          <a
            :href="currentProfile.cvPdfUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="flex w-full items-center justify-between rounded-md bg-[#ff6b00] px-3.5 py-2.5 text-xs font-semibold text-[#111318] transition-colors hover:bg-[#ff8533]"
          >
            <span class="inline-flex items-center gap-2">
              <FileText class="h-4 w-4" />
              {{ t('Télécharger le CV PDF (CV-as-Code)', 'Download PDF Resume (CV-as-Code)') }}
            </span>
            <ExternalLink class="h-3.5 w-3.5" />
          </a>

          <a
            :href="`mailto:${currentProfile.email}`"
            class="flex w-full items-center justify-between rounded-md border border-[#eef0f5]/12 bg-[#191d25] px-3.5 py-2.5 text-xs font-medium text-[#f4f5f7] hover:border-[#eef0f5]/25"
          >
            <span class="inline-flex items-center gap-2">
              <Mail class="h-4 w-4 text-[#ff6b00]" />
              {{ t('Envoyer un email', 'Send an email') }}
            </span>
            <ExternalLink class="h-3.5 w-3.5 text-[#8d96a8]" />
          </a>

          <a
            :href="currentProfile.githubUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="flex w-full items-center justify-between rounded-md border border-[#eef0f5]/12 bg-[#191d25] px-3.5 py-2.5 text-xs font-medium text-[#f4f5f7] hover:border-[#eef0f5]/25"
          >
            <span class="inline-flex items-center gap-2">
              <Github class="h-4 w-4 text-[#ff6b00]" />
              GitHub ({{ currentProfile.handle }})
            </span>
            <ExternalLink class="h-3.5 w-3.5 text-[#8d96a8]" />
          </a>

          <a
            :href="currentProfile.linkedinUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="flex w-full items-center justify-between rounded-md border border-[#eef0f5]/12 bg-[#191d25] px-3.5 py-2.5 text-xs font-medium text-[#f4f5f7] hover:border-[#eef0f5]/25"
          >
            <span class="inline-flex items-center gap-2">
              <Linkedin class="h-4 w-4 text-[#ff6b00]" />
              LinkedIn
            </span>
            <ExternalLink class="h-3.5 w-3.5 text-[#8d96a8]" />
          </a>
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
