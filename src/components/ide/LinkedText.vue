<script setup lang="ts">
import { computed } from 'vue'
import { tokenizeProjectMentions } from '@/utils/projectLinks'

interface Props {
  text: string
  excludeSlug?: string
}

const props = defineProps<Props>()

const emit = defineEmits<{
  openProject: [slug: string]
}>()

const segments = computed(() => tokenizeProjectMentions(props.text, props.excludeSlug))
</script>

<template>
  <span>
    <template v-for="(segment, index) in segments" :key="index">
      <button
        v-if="segment.type === 'project'"
        type="button"
        title="Ouvrir la fiche projet"
        class="unslop-ease inline cursor-pointer rounded-xs font-medium text-ink underline decoration-accent/70 decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent focus-visible:outline-2 focus-visible:outline-accent"
        @click="emit('openProject', segment.slug)"
      >
        {{ segment.label }}
      </button>
      <template v-else>{{ segment.value }}</template>
    </template>
  </span>
</template>
