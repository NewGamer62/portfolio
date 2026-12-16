import { computed, ref } from 'vue'
import { normalizeText } from '@/data/agent'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import type { CommandItem } from '@/types/ide'

export function buildCommandItems(): CommandItem[] {
  const fileCommands: CommandItem[] = [
    {
      id: 'file:overview',
      label: 'README.md',
      description: 'Présentation générale et repères clés',
      category: 'Fichier',
      keywords: ['accueil', 'readme', 'profil', 'presentation', 'hero'],
      targetFileId: 'overview',
    },
    {
      id: 'file:projects',
      label: 'projects/index.md',
      description: 'Catalogue filtrable des 10 réalisations',
      category: 'Fichier',
      keywords: ['projets', 'catalogue', 'etudes de cas', 'realisations'],
      targetFileId: 'projects',
    },
    {
      id: 'file:stack',
      label: 'stack.config.ts',
      description: 'Matrice de compétences et technologies',
      category: 'Fichier',
      keywords: ['stack', 'competences', 'technologies', 'typescript', 'python', 'go', 'docker'],
      targetFileId: 'stack',
    },
    {
      id: 'file:timeline',
      label: 'parcours.log',
      description: 'BUT 3 IUT Calais, stage BUT 2 et open-source',
      category: 'Fichier',
      keywords: ['parcours', 'formation', 'experience', 'iut', 'calais', 'stage'],
      targetFileId: 'timeline',
    },
    {
      id: 'file:contact',
      label: 'contact.json',
      description: `Email (${profile.email}), liens et disponibilité 2027`,
      category: 'Fichier',
      keywords: ['contact', 'email', 'mail', 'stage', '2027', 'linkedin', 'github'],
      targetFileId: 'contact',
    },
  ]

  const projectCommands: CommandItem[] = projects.map((project) => ({
    id: `project:${project.slug}`,
    label: `projects/${project.slug}.md`,
    description: `${project.title} - ${project.subtitle}`,
    category: 'Projet',
    keywords: [project.title, project.category, project.year, ...project.stack],
    targetFileId: `project:${project.slug}`,
  }))

  const actionCommands: CommandItem[] = [
    {
      id: 'action:toggle-theme',
      label: 'Basculer le thème (Clair / Sombre)',
      description: 'Alterner entre le thème sombre par défaut et le mode clair',
      category: 'Action',
      keywords: ['theme', 'clair', 'sombre', 'light', 'dark', 'mode', 'apparence'],
      actionId: 'toggle-theme',
    },
    {
      id: 'action:cv',
      label: 'Télécharger le CV (PDF)',
      description: 'Ouvrir cv_fr.pdf généré par CV-as-Code',
      category: 'Action',
      keywords: ['cv', 'pdf', 'curriculum', 'typst'],
      externalUrl: profile.cvPdfUrl,
    },
    {
      id: 'action:github',
      label: 'Profil GitHub (NewGamer62)',
      description: 'Accéder aux dépôts publics sur GitHub',
      category: 'Action',
      keywords: ['github', 'code', 'newgamer62'],
      externalUrl: profile.githubUrl,
    },
    {
      id: 'action:linkedin',
      label: 'Profil LinkedIn',
      description: 'Voir le profil LinkedIn de Noa Gaillard',
      category: 'Action',
      keywords: ['linkedin', 'reseau'],
      externalUrl: profile.linkedinUrl,
    },
  ]

  return [...fileCommands, ...projectCommands, ...actionCommands]
}

export function useCommandPalette() {
  const isOpen = ref(false)
  const query = ref('')
  const selectedIndex = ref(0)
  const allItems = buildCommandItems()

  const filteredItems = computed(() => {
    const needle = normalizeText(query.value)
    if (!needle) return allItems

    return allItems.filter((item) => {
      const haystack = normalizeText(`${item.label} ${item.description} ${item.keywords.join(' ')}`)
      return haystack.includes(needle)
    })
  })

  function open(): void {
    isOpen.value = true
    query.value = ''
    selectedIndex.value = 0
  }

  function close(): void {
    isOpen.value = false
  }

  function toggle(): void {
    if (isOpen.value) {
      close()
    } else {
      open()
    }
  }

  function setQuery(value: string): void {
    query.value = value
    selectedIndex.value = 0
  }

  function moveSelection(delta: number): void {
    const count = filteredItems.value.length
    if (count === 0) {
      selectedIndex.value = 0
      return
    }
    selectedIndex.value = (selectedIndex.value + delta + count) % count
  }

  return {
    isOpen,
    query,
    selectedIndex,
    filteredItems,
    open,
    close,
    toggle,
    setQuery,
    moveSelection,
  }
}
