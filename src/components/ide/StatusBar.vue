<script setup lang="ts">
import { GitBranch } from 'lucide-vue-next'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
</script>

<template>
  <footer
    class="flex h-7 shrink-0 items-center justify-between border-t border-[#eef0f5]/[0.08] bg-[#090b10] px-3 font-mono text-xs text-[#767e92]"
  >
    <div class="flex items-center gap-4">
      <span class="inline-flex items-center gap-1.5 text-[#a3a9b8]">
        <GitBranch class="h-3.5 w-3.5 text-[#767e92]" :stroke-width="1.5" />
        <span>main</span>
      </span>

      <span class="inline-flex items-center gap-2 text-[#a3a9b8]">
        <span class="h-1.5 w-1.5 rounded-full bg-[#4cc38a]" aria-hidden="true"></span>
        <span>Stage Mars 2027 (14-16 sem.)</span>
      </span>
    </div>

    <div class="hidden items-center gap-4 tabular-nums sm:flex">
      <span>{{ projects.length }} projets</span>
      <span>Vue 3 · TypeScript</span>
      <a
        :href="profile.githubUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="unslop-ease text-[#a3a9b8] underline-offset-2 transition-colors hover:text-[#eef0f5] hover:underline"
      >
        @{{ profile.handle }}
      </a>
    </div>
  </footer>
</template>
