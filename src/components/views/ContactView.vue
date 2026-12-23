<script setup lang="ts">
import { Check, Copy, Download, ExternalLink, Github, Linkedin, Mail } from 'lucide-vue-next'
import { computed, ref } from 'vue'
import { useLocale } from '@/composables/useLocale'
import { getProfile } from '@/data/localized'

const { locale, t } = useLocale()
const currentProfile = computed(() => getProfile(locale.value))

const copied = ref(false)
let copyTimeout: ReturnType<typeof setTimeout> | null = null

const contactJsonPreview = computed(() =>
  JSON.stringify(
    {
      name: currentProfile.value.name,
      handle: currentProfile.value.handle,
      role: currentProfile.value.role,
      location: currentProfile.value.location,
      availability: currentProfile.value.availability,
      email: currentProfile.value.email,
      links: {
        github: currentProfile.value.githubUrl,
        linkedin: currentProfile.value.linkedinUrl,
        cv_pdf: currentProfile.value.cvPdfUrl,
      },
    },
    null,
    2,
  ),
)

async function copyEmail(): Promise<void> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(currentProfile.value.email)
    }
    copied.value = true
    if (copyTimeout) clearTimeout(copyTimeout)
    copyTimeout = setTimeout(() => {
      copied.value = false
    }, 2500)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <section class="mx-auto max-w-4xl space-y-8 px-6 py-8">
    <header class="space-y-2 border-b border-hairline pb-6">
      <p class="font-mono text-xs text-ink-muted">contact.json</p>
      <h1 class="text-3xl font-medium tracking-[-0.02em] text-ink">
        {{ t('Contact & Disponibilité', 'Contact & Availability') }}
      </h1>
      <p class="text-sm text-ink-secondary">
        {{
          t(
            "Pour échanger sur une opportunité de stage de fin d'études dès mars 2027 (14 à 16 semaines) ou sur un projet technique.",
            'Reach out to discuss a final-year internship starting March 2027 (14 to 16 weeks) or a technical collaboration.',
          )
        }}
      </p>
    </header>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div class="surface-card rounded-xl border border-hairline bg-card p-5">
        <div class="flex items-center gap-2 font-mono text-xs text-ink-muted">
          <Mail class="h-4 w-4 text-ink-secondary" :stroke-width="1.5" />
          <span>{{ t('Email professionnel', 'Direct email') }}</span>
        </div>

        <p class="mt-3 font-mono text-base font-medium text-ink break-all">
          {{ currentProfile.email }}
        </p>

        <div class="mt-4 flex flex-wrap gap-2.5">
          <a
            :href="`mailto:${currentProfile.email}`"
            class="btn-primary-highlight unslop-ease inline-flex h-10 items-center gap-2 rounded-lg bg-btn-primary px-4 text-xs font-medium text-btn-primary-ink transition-colors hover:bg-btn-primary-hover focus-visible:outline-2 focus-visible:outline-accent"
          >
            <Mail class="h-4 w-4" :stroke-width="1.5" />
            <span>{{ t('Envoyer un email', 'Send an email') }}</span>
          </a>

          <button
            type="button"
            class="unslop-ease inline-flex h-10 items-center gap-2 rounded-lg border border-hairline bg-raised px-4 text-xs font-medium text-ink transition-colors hover:border-border-hover hover:bg-raised-hover focus-visible:outline-2 focus-visible:outline-accent"
            @click="copyEmail"
          >
            <Check v-if="copied" class="h-4 w-4 text-positive" :stroke-width="1.5" />
            <Copy v-else class="h-4 w-4 text-ink-secondary" :stroke-width="1.5" />
            <span>{{ copied ? t('Copié', 'Copied') : t("Copier l'email", 'Copy email') }}</span>
          </button>
        </div>

        <span class="sr-only" aria-live="polite">
          {{
            copied
              ? t(
                  'Adresse email copiée dans le presse-papiers',
                  'Email address copied to clipboard',
                )
              : ''
          }}
        </span>
      </div>

      <div class="surface-card space-y-3 rounded-xl border border-hairline bg-card p-5">
        <p class="font-mono text-xs text-ink-muted">{{ t('Liens directs', 'Direct links') }}</p>

        <a
          :href="currentProfile.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="unslop-ease flex items-center justify-between rounded-lg border border-subtle bg-canvas px-3.5 py-2.5 text-sm text-ink transition-colors hover:border-strong hover:bg-raised"
        >
          <span class="inline-flex items-center gap-2.5">
            <Github class="h-4 w-4 text-ink-muted" :stroke-width="1.5" />
            <span>GitHub (@{{ currentProfile.handle }})</span>
          </span>
          <ExternalLink class="h-4 w-4 text-ink-muted" :stroke-width="1.5" />
        </a>

        <a
          :href="currentProfile.linkedinUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="unslop-ease flex items-center justify-between rounded-lg border border-subtle bg-canvas px-3.5 py-2.5 text-sm text-ink transition-colors hover:border-strong hover:bg-raised"
        >
          <span class="inline-flex items-center gap-2.5">
            <Linkedin class="h-4 w-4 text-ink-muted" :stroke-width="1.5" />
            <span>LinkedIn (Noa Gaillard)</span>
          </span>
          <ExternalLink class="h-4 w-4 text-ink-muted" :stroke-width="1.5" />
        </a>

        <a
          :href="currentProfile.cvPdfUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="unslop-ease flex items-center justify-between rounded-lg border border-subtle bg-canvas px-3.5 py-2.5 text-sm text-ink transition-colors hover:border-strong hover:bg-raised"
        >
          <span class="inline-flex items-center gap-2.5">
            <Download class="h-4 w-4 text-ink-muted" :stroke-width="1.5" />
            <span>{{ t('Curriculum Vitae (PDF - CV-as-Code)', 'Resume (PDF - CV-as-Code)') }}</span>
          </span>
          <ExternalLink class="h-4 w-4 text-ink-muted" :stroke-width="1.5" />
        </a>
      </div>
    </div>

    <div class="space-y-2">
      <h2 class="text-xs font-medium text-ink-muted">
        {{ t('Aperçu structuré (contact.json)', 'Structured preview (contact.json)') }}
      </h2>
      <pre
        class="overflow-x-auto rounded-xl border border-hairline bg-chrome p-4 font-mono text-xs leading-relaxed text-ink-secondary"
      ><code>{{ contactJsonPreview }}</code></pre>
    </div>
  </section>
</template>
