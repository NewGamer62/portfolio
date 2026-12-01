<script setup lang="ts">
import { GitBranch } from 'lucide-vue-next'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
</script>

<template>
  <footer
    class="flex h-7 shrink-0 items-center justify-between border-t border-zinc-800 bg-zinc-950 px-3 font-mono text-[11px] text-zinc-400"
  >
    <div class="flex items-center gap-4">
      <span class="inline-flex items-center gap-1.5 text-zinc-300">
        <GitBranch class="h-3.5 w-3.5 text-cyan-400" />
        <span>main</span>
      </span>

      <span class="inline-flex items-center gap-1.5 text-emerald-400">
        <span class="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true"></span>
        <span>Stage Mars 2027 (14-16 sem.)</span>
      </span>
    </div>

    <div class="hidden items-center gap-4 sm:flex">
      <span>{{ projects.length }} projets</span>
      <span>Vue 3 · TypeScript</span>
      <a
        :href="profile.githubUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="text-zinc-300 underline-offset-2 hover:text-cyan-400 hover:underline"
      >
        @{{ profile.handle }}
      </a>
    </div>
  </footer>
</template>
