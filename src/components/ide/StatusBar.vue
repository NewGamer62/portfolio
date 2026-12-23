<script setup lang="ts">
import { GitBranch } from 'lucide-vue-next'
import { useLocale } from '@/composables/useLocale'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'

const { t } = useLocale()
</script>

<template>
  <footer
    class="flex h-7 shrink-0 items-center justify-between border-t border-hairline bg-chrome px-3 font-mono text-xs text-ink-muted"
  >
    <div class="flex items-center gap-4">
      <span class="inline-flex items-center gap-1.5 text-ink-secondary">
        <GitBranch class="h-3.5 w-3.5 text-ink-muted" :stroke-width="1.5" />
        <span>main</span>
      </span>

      <span class="inline-flex items-center gap-2 text-ink-secondary">
        <span class="h-1.5 w-1.5 rounded-full bg-positive" aria-hidden="true"></span>
        <span>{{ t('Stage Mars 2027 (14-16 sem.)', 'March 2027 Internship (14-16 wks)') }}</span>
      </span>
    </div>

    <div class="hidden items-center gap-4 tabular-nums sm:flex">
      <span>{{ projects.length }} {{ t('projets', 'projects') }}</span>
      <span>Vue 3 · TypeScript</span>
      <a
        :href="profile.githubUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="unslop-ease text-ink-secondary underline-offset-2 transition-colors hover:text-ink hover:underline"
      >
        @{{ profile.handle }}
      </a>
    </div>
  </footer>
</template>
