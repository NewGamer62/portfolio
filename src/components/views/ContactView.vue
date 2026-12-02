<script setup lang="ts">
import { Check, Copy, Download, ExternalLink, Github, Linkedin, Mail } from 'lucide-vue-next'
import { computed, ref } from 'vue'
import { profile } from '@/data/profile'

const copied = ref(false)
let copyTimeout: ReturnType<typeof setTimeout> | null = null

const contactJsonPreview = computed(() =>
  JSON.stringify(
    {
      name: profile.name,
      handle: profile.handle,
      role: profile.role,
      location: profile.location,
      availability: profile.availability,
      email: profile.email,
      links: {
        github: profile.githubUrl,
        linkedin: profile.linkedinUrl,
        cv_pdf: profile.cvPdfUrl,
      },
    },
    null,
    2,
  ),
)

async function copyEmail(): Promise<void> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(profile.email)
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
    <header class="space-y-2 border-b border-[#eef0f5]/[0.08] pb-6">
      <p class="font-mono text-xs text-[#767e92]">contact.json</p>
      <h1 class="text-3xl font-medium tracking-[-0.02em] text-[#eef0f5]">
        Contact &amp; Disponibilité
      </h1>
      <p class="text-sm text-[#a3a9b8]">
        Pour échanger sur une opportunité de stage de fin d'études dès mars 2027 (14 à 16 semaines)
        ou sur un projet technique.
      </p>
    </header>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div class="rounded-xl border border-[#eef0f5]/[0.08] bg-[#141822] p-5">
        <div class="flex items-center gap-2 font-mono text-xs text-[#767e92]">
          <Mail class="h-4 w-4 text-[#a3a9b8]" :stroke-width="1.5" />
          <span>Email professionnel</span>
        </div>

        <p class="mt-3 font-mono text-base font-medium text-[#eef0f5] break-all">
          {{ profile.email }}
        </p>

        <div class="mt-4 flex flex-wrap gap-2.5">
          <a
            :href="`mailto:${profile.email}`"
            class="btn-primary-highlight unslop-ease inline-flex h-10 items-center gap-2 rounded-lg bg-[#eef0f5] px-4 text-xs font-medium text-[#090b10] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-[#5b9bff]"
          >
            <Mail class="h-4 w-4" :stroke-width="1.5" />
            <span>Envoyer un email</span>
          </a>

          <button
            type="button"
            class="unslop-ease inline-flex h-10 items-center gap-2 rounded-lg border border-[#eef0f5]/[0.10] bg-[#1c2130] px-4 text-xs font-medium text-[#eef0f5] transition-colors hover:border-[#eef0f5]/[0.20] hover:bg-[#23293b] focus-visible:outline-2 focus-visible:outline-[#5b9bff]"
            @click="copyEmail"
          >
            <Check v-if="copied" class="h-4 w-4 text-[#4cc38a]" :stroke-width="1.5" />
            <Copy v-else class="h-4 w-4 text-[#a3a9b8]" :stroke-width="1.5" />
            <span>{{ copied ? 'Copié' : "Copier l'email" }}</span>
          </button>
        </div>

        <span class="sr-only" aria-live="polite">
          {{ copied ? 'Adresse email copiée dans le presse-papiers' : '' }}
        </span>
      </div>

      <div class="space-y-3 rounded-xl border border-[#eef0f5]/[0.08] bg-[#141822] p-5">
        <p class="font-mono text-xs text-[#767e92]">Liens directs</p>

        <a
          :href="profile.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="unslop-ease flex items-center justify-between rounded-lg border border-[#eef0f5]/[0.06] bg-[#0e1118] px-3.5 py-2.5 text-sm text-[#eef0f5] transition-colors hover:border-[#eef0f5]/[0.16] hover:bg-[#1c2130]"
        >
          <span class="inline-flex items-center gap-2.5">
            <Github class="h-4 w-4 text-[#767e92]" :stroke-width="1.5" />
            <span>GitHub (@{{ profile.handle }})</span>
          </span>
          <ExternalLink class="h-4 w-4 text-[#767e92]" :stroke-width="1.5" />
        </a>

        <a
          :href="profile.linkedinUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="unslop-ease flex items-center justify-between rounded-lg border border-[#eef0f5]/[0.06] bg-[#0e1118] px-3.5 py-2.5 text-sm text-[#eef0f5] transition-colors hover:border-[#eef0f5]/[0.16] hover:bg-[#1c2130]"
        >
          <span class="inline-flex items-center gap-2.5">
            <Linkedin class="h-4 w-4 text-[#767e92]" :stroke-width="1.5" />
            <span>LinkedIn (Noa Gaillard)</span>
          </span>
          <ExternalLink class="h-4 w-4 text-[#767e92]" :stroke-width="1.5" />
        </a>

        <a
          :href="profile.cvPdfUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="unslop-ease flex items-center justify-between rounded-lg border border-[#eef0f5]/[0.06] bg-[#0e1118] px-3.5 py-2.5 text-sm text-[#eef0f5] transition-colors hover:border-[#eef0f5]/[0.16] hover:bg-[#1c2130]"
        >
          <span class="inline-flex items-center gap-2.5">
            <Download class="h-4 w-4 text-[#767e92]" :stroke-width="1.5" />
            <span>Curriculum Vitae (PDF - CV-as-Code)</span>
          </span>
          <ExternalLink class="h-4 w-4 text-[#767e92]" :stroke-width="1.5" />
        </a>
      </div>
    </div>

    <div class="space-y-2">
      <h2 class="text-xs font-medium text-[#767e92]">Aperçu structuré (contact.json)</h2>
      <pre
        class="overflow-x-auto rounded-xl border border-[#eef0f5]/[0.08] bg-[#090b10] p-4 font-mono text-xs leading-relaxed text-[#a3a9b8]"
      ><code>{{ contactJsonPreview }}</code></pre>
    </div>
  </section>
</template>
