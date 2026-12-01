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
    <header class="space-y-2 border-b border-zinc-800 pb-6">
      <p class="font-mono text-xs text-emerald-400">contact.json</p>
      <h1 class="text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
        Contact &amp; Disponibilité
      </h1>
      <p class="text-sm text-zinc-400">
        Pour échanger sur une opportunité de stage de fin d'études dès mars 2027 (14 à 16 semaines)
        ou sur un projet technique.
      </p>
    </header>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div class="rounded-lg border border-zinc-800 bg-zinc-950/70 p-5">
        <div class="flex items-center gap-2 text-xs font-mono text-zinc-400">
          <Mail class="h-4 w-4 text-cyan-400" />
          <span>Email professionnel</span>
        </div>

        <p class="mt-3 font-mono text-base font-semibold text-zinc-100 break-all">
          {{ profile.email }}
        </p>

        <div class="mt-4 flex flex-wrap gap-2.5">
          <button
            type="button"
            class="inline-flex items-center gap-2 rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-xs font-medium text-zinc-100 transition-colors hover:border-cyan-500/40 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-cyan-400"
            @click="copyEmail"
          >
            <Check v-if="copied" class="h-3.5 w-3.5 text-emerald-400" />
            <Copy v-else class="h-3.5 w-3.5 text-zinc-400" />
            <span>{{ copied ? 'Copié !' : "Copier l'email" }}</span>
          </button>

          <a
            :href="`mailto:${profile.email}`"
            class="inline-flex items-center gap-2 rounded-md bg-cyan-500 px-3 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-cyan-400 focus-visible:outline-2 focus-visible:outline-cyan-300"
          >
            <Mail class="h-3.5 w-3.5" />
            <span>Envoyer un email</span>
          </a>
        </div>

        <span class="sr-only" aria-live="polite">
          {{ copied ? 'Adresse email copiée dans le presse-papiers' : '' }}
        </span>
      </div>

      <div class="space-y-3 rounded-lg border border-zinc-800 bg-zinc-950/70 p-5">
        <p class="font-mono text-xs text-zinc-400">Liens directs</p>

        <a
          :href="profile.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center justify-between rounded-md border border-zinc-800 bg-zinc-900/70 px-3.5 py-2.5 text-sm text-zinc-200 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
        >
          <span class="inline-flex items-center gap-2.5">
            <Github class="h-4 w-4 text-zinc-400" />
            <span>GitHub (@{{ profile.handle }})</span>
          </span>
          <ExternalLink class="h-3.5 w-3.5 text-zinc-500" />
        </a>

        <a
          :href="profile.linkedinUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center justify-between rounded-md border border-zinc-800 bg-zinc-900/70 px-3.5 py-2.5 text-sm text-zinc-200 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
        >
          <span class="inline-flex items-center gap-2.5">
            <Linkedin class="h-4 w-4 text-sky-400" />
            <span>LinkedIn (Noa Gaillard)</span>
          </span>
          <ExternalLink class="h-3.5 w-3.5 text-zinc-500" />
        </a>

        <a
          :href="profile.cvPdfUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center justify-between rounded-md border border-zinc-800 bg-zinc-900/70 px-3.5 py-2.5 text-sm text-zinc-200 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
        >
          <span class="inline-flex items-center gap-2.5">
            <Download class="h-4 w-4 text-emerald-400" />
            <span>Curriculum Vitae (PDF - CV-as-Code)</span>
          </span>
          <ExternalLink class="h-3.5 w-3.5 text-zinc-500" />
        </a>
      </div>
    </div>

    <div class="space-y-2">
      <h2 class="font-mono text-xs font-semibold tracking-wider text-zinc-400 uppercase">
        Aperçu structuré (contact.json)
      </h2>
      <pre
        class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950 p-4 font-mono text-xs leading-relaxed text-zinc-300"
      ><code>{{ contactJsonPreview }}</code></pre>
    </div>
  </section>
</template>
