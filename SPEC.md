# Spec : Portfolio Web Noa Gaillard (Interface IDE IA)

## Hypothèses explicites

1. **Application 100% statique :** SPA client en Vue 3 + Vite + TypeScript + Tailwind CSS v4. Node.js sert uniquement à la toolchain de build et aux tests, jamais en serveur de production.
2. **Langue principale :** Français, adapté au jury de l'IUT de Calais (BUT 3) et aux recruteurs francophones.
3. **Cible navigateurs :** Navigateurs modernes uniquement (Chrome, Firefox, Safari, Edge).
4. **Interface IDE IA accessible :** Thème sombre par défaut (explorateur de fichiers, éditeur à onglets, panneau AI Assistant déterministe 100% client sans appel API externe ni clé secrète, Command Palette `Ctrl+K` / `Cmd+K`, barre de statut) avec adaptation mobile responsive via tiroirs/navigation dédiée sous `768px`.
5. **Source de données fusionnée :** Contenus issus du WordPress actuel (`ecv.jrcan.dev/noagaillard/`) complétés et mis à jour avec le coffre Obsidian (`Index-Projets.md`, `Index-Stack.md`, `CV-as-Code.md`) pour refléter les projets et technologies récentes (Go, MCP, Typst, Kubernetes, .NET 10, NaturSQL, PixelHub, Repo-Doctor, Noa-Cockpit-MCP, Project206Saas) en plus des réalisations déjà présentes sur WordPress (FootNow, HeatTrainer, AstroPhoto, Éditeur de Magasin).
6. **Âge dynamique :** Si l'âge est affiché, il est calculé dynamiquement à partir du `02/10/2006` et jamais figé en dur.
7. **Hygiène & confidentialité :** Aucun secret, aucun mot de passe d'application WordPress et aucun numéro de téléphone personnel n'apparaissent dans le dépôt Git.

---

## Objective

Concevoir et livrer un portfolio web interactif simulant un environnement de développement dédié IA (façon Antigravity / Cursor) tout en restant immédiatement lisible et navigable pour un recruteur non-développeur ou un membre du jury IUT pressé.

### Utilisateurs & Scénarios clés

- **Recruteur tech / Maître de stage (Stage BUT 3 dès mars 2027, 14-16 semaines) :** Doit comprendre le positionnement ("Concepteur Développeur Fullstack & Intégration IA"), parcourir 3 à 4 projets phares avec métriques concrètes et accéder au CV PDF (`CV-as-Code`) ou aux liens GitHub/LinkedIn en moins de 30 secondes, sans être bloqué par le décor IDE.
- **Jury académique IUT Calais :** Doit retrouver une présentation claire du parcours BUT 3, des compétences techniques vérifiables, des études de cas structurées (problème, architecture, stack, résultats, liens) et un livrable web techniquement propre.

### Architecture fonctionnelle de l'IDE

- **TitleBar :** Nom du workspace (`noa-gaillard.portfolio`), déclencheur de la Command Palette (`Ctrl+K` / `Cmd+K`), bouton de bascule du panneau AI Assistant, menu mobile sous `768px`.
- **Explorateur de fichiers (`portfolio/`) :** Arborescence cliquable ouvrant des onglets dédiés :
  - `README.md` : Présentation / Hero, pitch Fullstack & IA, disponibilité stage mars 2027, accès rapides vers les projets phares et le CV PDF.
  - `projects/` : Liste filtrable par catégorie/technologie + fiches détaillées par projet (résumé, architecture, stack, points techniques, liens GitHub/démo).
  - `stack.config.ts` : Matrice de compétences organisée en 5 pôles (Backend & Langages, Persistance & Données, Frontend & Mobile, IA & Traitement de Données, DevOps & Tooling).
  - `parcours.log` : Chronologie académique et professionnelle (BUT Informatique IUT de Calais, Stage BUT 2 sur Project206Saas, compétences clés).
  - `contact.json` : Coordonnées publiques, copie rapide d'email, liens GitHub (`NewGamer62`), LinkedIn et téléchargement direct du CV PDF (`CV-as-Code`).
- **Éditeur à onglets (`EditorTabs`) :** Ouverture, fermeture et bascule fluide entre fichiers ; fil d'Ariane ; synchronisation possible avec les ancres/paramètres d'URL pour partager un lien direct vers un projet ou une section.
- **Panneau AI Assistant (droite, rétractable sur desktop, onglet/tiroir sur mobile) :** Assistant déterministe 100% local avec prompts rapides pré-câblés ("Profil en 30s", "Projets IA & Backend", "Stack technique", "Disponibilité stage 2027") et champ de recherche par mots-clés renvoyant des réponses structurées avec boutons cliquables ouvrant les onglets correspondants.
- **Command Palette (`Ctrl+K` / `Cmd+K`) :** Recherche instantanée sur les fichiers, projets et technologies pour ouvrir directement la vue ciblée.
- **StatusBar :** Branche `main`, indicateur de disponibilité (`Stage Mars 2027 - 14 à 16 sem.`), compteur de projets, liens rapides.

---

## Tech Stack

- **Outillage de build :** Node.js 24 LTS + npm 11 (build et CI uniquement)
- **Framework UI :** Vue 3.5+ (`<script setup lang="ts">`, Composition API)
- **Langage :** TypeScript 5.x (`strict: true`)
- **Bundler :** Vite 6+ avec `@vitejs/plugin-vue` et `vue-tsc` pour le contrôle de types strict
- **Styling :** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icônes :** `lucide-vue-next`
- **Tests :** Vitest + `@vue/test-utils` + `happy-dom`
- **Qualité & Formatage :** ESLint (flat config Vue + TypeScript) + Prettier
- **Hébergement & CI/CD :** GitHub Actions + GitHub Pages (ou Cloudflare Pages), 100% gratuit

---

## Commands

```bash
# Serveur de développement local avec HMR
npm run dev

# Vérification stricte des types TypeScript / Vue SFC
npm run typecheck    # vue-tsc --noEmit

# Build de production (typecheck + bundle Vite)
npm run build        # vue-tsc --noEmit && vite build

# Prévisualisation locale du bundle de production
npm run preview      # vite preview

# Tests unitaires et composants
npm run test         # vitest run
npm run test:coverage # vitest run --coverage

# Lint et vérification du formatage
npm run lint         # eslint .
npm run format:check # prettier --check .
```

---

## Project Structure

```text
Portfolio/
├── .github/
│   └── workflows/
│       ├── ci.yml                  # Lint, typecheck, tests et build sur PR/push
│       └── deploy.yml              # Déploiement statique gratuit
├── docs/
│   └── intent/
│       └── portfolio-ide-ia.md     # Déclaration d'intention validée
├── public/                         # Favicon, manifest, assets statiques publics
├── src/
│   ├── assets/                     # Polices locales éventuelles, styles globaux Tailwind
│   ├── components/
│   │   ├── ide/                    # Shell IDE (TitleBar, SidebarExplorer, EditorTabs, StatusBar, CommandPalette, AgentPanel)
│   │   └── views/                  # Vues éditeur (OverviewView, ProjectsView, ProjectDetailView, StackView, TimelineView, ContactView)
│   ├── composables/                # Logique réactive (useIdeWorkspace.ts, useCommandPalette.ts, useAgentPanel.ts)
│   ├── data/                       # Sources typées (profile.ts, projects.ts, stack.ts, timeline.ts, agent.ts)
│   ├── types/                      # Contrats TypeScript (ide.ts, portfolio.ts)
│   ├── utils/                      # Fonctions pures (date/âge dynamique, filtrage/recherche)
│   ├── App.vue
│   └── main.ts
├── tests/
│   ├── unit/                       # Tests composables, utils et intégrité des données
│   └── components/                 # Tests de rendu et d'interactions des vues clés
├── SPEC.md                         # Spécification vivante du projet
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Code Style

- Syntaxe exclusive `<script setup lang="ts">` avec props/emits typés par interfaces TypeScript.
- Zéro barrel files (`index.ts`) : imports directs vers le fichier cible pour préserver les performances Vite et la lisibilité.
- Classes utilitaires Tailwind CSS, accessibilité clavier complète (`button` natifs, `aria-label`, `focus-visible`).
- Commits atomiques au format Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`, `ci:`, `refactor:`), jamais de commit massif.

```vue
<script setup lang="ts">
import { X } from 'lucide-vue-next'
import type { IdeTab } from '@/types/ide'

interface Props {
  tabs: IdeTab[]
  activeTabId: string
}

defineProps<Props>()

const emit = defineEmits<{
  select: [tabId: string]
  close: [tabId: string]
}>()
</script>

<template>
  <nav aria-label="Onglets ouverts" class="flex items-center overflow-x-auto border-b border-zinc-800 bg-zinc-950">
    <div
      v-for="tab in tabs"
      :key="tab.id"
      class="flex items-center border-r border-zinc-800"
      :class="tab.id === activeTabId ? 'bg-zinc-900 text-zinc-100' : 'text-zinc-400 hover:text-zinc-200'"
    >
      <button
        type="button"
        class="px-3 py-2 text-xs font-mono focus-visible:outline-2 focus-visible:outline-sky-400"
        :aria-current="tab.id === activeTabId ? 'page' : undefined"
        @click="emit('select', tab.id)"
      >
        {{ tab.label }}
      </button>
      <button
        v-if="tab.closable"
        type="button"
        :aria-label="`Fermer ${tab.label}`"
        class="mr-1.5 rounded p-0.5 text-zinc-500 hover:bg-zinc-800 hover:text-zinc-200"
        @click="emit('close', tab.id)"
      >
        <X class="h-3.5 w-3.5" />
      </button>
    </div>
  </nav>
</template>
```

---

## Testing Strategy

1. **Tests unitaires (`tests/unit/`, Vitest) :**
   - `useIdeWorkspace` : ouverture sans doublon d'onglet, bascule, fermeture de l'onglet actif avec fallback propre, impossibilité de tout fermer si le dernier onglet est verrouillé ou fallback vers `README.md`.
   - `useCommandPalette` & `useAgentPanel` : recherche insensible à la casse et aux accents, correspondance sur les mots-clés (technos, stage, projets), retour des liens d'onglets valides.
   - `age.ts` : calcul dynamique de l'âge à partir du `02/10/2006` (avant et après anniversaire).
   - Intégrité des données (`data-integrity.spec.ts`) : unicité des IDs projets, validité des URLs GitHub/démo, cohérence des tags technologies entre `projects.ts` et `stack.ts`.
2. **Tests composants (`tests/components/`, `@vue/test-utils` + `happy-dom`) :**
   - Navigation entre onglets depuis `SidebarExplorer` et `EditorTabs`.
   - Filtrage des projets par catégorie/technologie dans `ProjectsView`.
   - Ouverture de la `CommandPalette` via raccourci clavier et sélection d'une entrée.
3. **Vérification navigateur (`/browser`) :**
   - Inspection du build servi localement en desktop (`1440px`) et mobile (`390px`), vérification zéro erreur console, zéro débordement horizontal, contraste lisible et navigation clavier fonctionnelle.

---

## Boundaries

- **Toujours faire :**
  - Exécuter `npm run typecheck`, `npm run lint`, `npm run test` et `npm run build` avant tout commit.
  - Découper le travail en commits atomiques et propres (Conventional Commits).
  - Respecter le contraste WCAG 2.2 AA et la navigation clavier.
  - Arrêter tout serveur local (`vite dev` / `vite preview`) dès la fin des vérifications.
- **Demander avant :**
  - Ajouter une dépendance runtime non prévue dans la section Tech Stack.
  - Écrire ou modifier le WordPress `ecv.jrcan.dev/noagaillard/`.
  - Pousser ou modifier le dépôt existant `NewGamer62/newgamer62.github.io`.
  - Intégrer un service tiers de formulaire de contact (Web3Forms, Formspree, etc.).
- **Ne jamais faire :**
  - Commiter le mot de passe d'application WordPress, des clés API ou le numéro de téléphone personnel.
  - Réaliser un commit monolithique géant (+5000 lignes d'un coup).
  - Désactiver les règles ESLint/TypeScript (`@ts-ignore`, `eslint-disable`) ou supprimer/contourner des tests en échec.

---

## Success Criteria

- `npm run typecheck`, `npm run lint`, `npm run test` et `npm run build` réussissent avec 0 erreur et 0 avertissement bloquant.
- Le rendu visuel desktop (`1440px`) et mobile (`390px`) est validé sans erreur console ni débordement horizontal, avec des performances Core Web Vitals cibles : LCP < 2.5s et CLS < 0.1.
- Le dépôt GitHub est créé avec un historique lisible de commits atomiques, un `README.md` complet (stack, aperçu, démarrage rapide, licence) et un pipeline CI/CD déployant gratuitement le site en production.
- Une fois le site en ligne, un lien/bandeau pointant vers le nouveau portfolio est ajouté sur `ecv.jrcan.dev/noagaillard/` et une fiche projet dédiée est synchronisée dans le coffre Obsidian.

---

## Décisions validées

1. **Dépôt GitHub & hébergement :** Nouveau dépôt dédié `NewGamer62/portfolio` déployé gratuitement sur GitHub Pages (`https://newgamer62.github.io/portfolio/`, avec `base: '/portfolio/'` en build Vite). Le dépôt existant `NewGamer62/newgamer62.github.io` n'est pas modifié.
2. **Sélection des projets phares (8 études de cas) :** `NaturSQL`, `PixelHub`, `Noa-Cockpit-MCP`, `Repo-Doctor`, `Project206Saas`, `FootNow`, `HeatTrainer` et `AstroPhoto` (avec `Éditeur de Magasin` et `Sabre Olympique` disponibles en réalisations complémentaires/archives).
3. **Mode de contact :** Bloc 100% statique (bouton de copie d'email + `mailto:` + LinkedIn + GitHub + téléchargement direct du CV PDF `CV-as-Code`).
4. **Adresse email publique :** `noagaillard0210@gmail.com`.
