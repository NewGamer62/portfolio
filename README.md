# Portfolio Web - Noa Gaillard (IDE IA & Acid-Fit 3D)

[![CI](https://github.com/NewGamer62/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/NewGamer62/portfolio/actions/workflows/ci.yml)
[![Deploy to GitHub Pages](https://github.com/NewGamer62/portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/NewGamer62/portfolio/actions/workflows/deploy.yml)
![Vue 3](https://img.shields.io/badge/Vue_3.5+-4FC08D?style=flat-square&logo=vuedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript_Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-000000?style=flat-square&logo=threedotjs&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_6-646CFF?style=flat-square&logo=vite&logoColor=white)

Portfolio web statique bilingue (`FR / EN`) offrant **deux expériences autonomes** construites sur une source de données unique (`src/data/`), réalisé dans le cadre du BUT 3 Informatique (IUT de Calais) et pour la recherche d'un stage de fin d'études (14 à 16 semaines dès mars 2027).

- **Version IDE IA :** [https://newgamer62.github.io/portfolio/](https://newgamer62.github.io/portfolio/)
- **Version 3D Acid-Fit :** [https://newgamer62.github.io/portfolio/acid-fit/](https://newgamer62.github.io/portfolio/acid-fit/)

---

## Deux Expériences, Une Source de Vérité

### 1. Interface IDE IA (`/`)

Reprend les repères d'un environnement de développement moderne tout en restant immédiatement lisible pour un recruteur ou un jury non-développeur :

- **Accueil éditorial (`README.md`) :** Présentation directe, disponibilité stage mars 2027, âge calculé dynamiquement, repères clés et téléchargement direct du CV PDF (`cv_fr.pdf` / `cv_en.pdf` via `CV-as-Code`).
- **Explorateur de fichiers & onglets (`projects/`, `stack.config.ts`, `parcours.log`, `contact.json`) :** Navigation fluide sans rechargement.
- **Études de cas filtrables :** 8 projets phares (`NaturSQL`, `PixelHub`, `devctl-mcp`, `Repo-Doctor`, `Project206 SaaS`, `FootNow`, `HeatTrainer`, `AstroPhoto`) et 4 réalisations complémentaires (`Alto Messenger`, `CPP-ERP-System`, `Éditeur de Magasin`, `Sabre Olympique`), filtrables par catégorie et par technologie (matching word-boundary).
- **Assistant IA local (100% déterministe) :** Panneau rétractable avec prompts rapides et recherche locale FR/EN sans aucun appel API externe ni clé secrète.
- **Command Palette (`Ctrl+K` / `Cmd+K`), thème sombre/clair & switch `FR / EN` :** Préférences persistées en `localStorage`, tiroirs dédiés sous `768px`.

### 2. Salle de Sport 3D Acid-Fit (`/acid-fit/`)

Expérience web 3D low-poly en vue première personne inspirée d'une salle de sport (clin d'œil aux propriétés **ACID** des bases de données), compilée dans un point d'entrée Vite dédié (chunk `three` isolé, zéro impact sur le poids de l'IDE) :

- **Salle par zones (`18m x 22m`) 100% procédurale Three.js :** Zone Cardio (`DevOps`), Poids Libres (`IA & Data`, `Backend`), Machines Guidées (`Persistance & Données`, `Frontend & Mobile`) et Mur des PR (`Projets & CV`), avec micro-animations légères (tapis roulants, poulies/piles synchronisées) et textures `CanvasTexture` traduites à la volée.
- **Avatar guide & corps FPS neutre :** Avatar style Minecraft athlétique à rig hiérarchique (`épaule -> bras -> coude -> avant-bras`), boîte de dialogue guidée avec bouton `Suivant` 1 clic, et corps première personne neutre visible en baissant le regard.
- **Navigation desktop & mobile :** Déplacement libre borné avec collisions AABB serrées (`ZQSD` / `WASD` / flèches), easter egg `[E]` sur le PC d'accueil pour basculer vers l'IDE, et ergonomie mobile dédiée (FOV portrait adaptatif `82°`, repères au sol tactiles, CTA fiche sous le pouce et tiroir bas fluide).

---

## Stack Technique

- **Frontend & 3D :** Vue 3.5+ (`<script setup lang="ts">`, Composition API), TypeScript 5.x (`strict: true`), Tailwind CSS v4, `lucide-vue-next`, Three.js (géométrie procédurale low-poly, zéro modèle externe lourd)
- **Build & Tooling :** Node.js 24, Vite 6 multi-pages (`index.html` + `acid-fit/index.html`, `base: '/portfolio/'` en production), `vue-tsc`
- **Qualité & Tests :** Vitest, `@vue/test-utils`, `happy-dom`, ESLint (flat config), Prettier (`51` tests unitaires et composants passants)
- **Déploiement :** 100% statique via GitHub Actions (`ci.yml` + `deploy.yml`) vers GitHub Pages

---

## Démarrage Rapide

```bash
git clone https://github.com/NewGamer62/portfolio.git
cd portfolio
npm install
npm run dev
```

En local :

- IDE IA : `http://localhost:5173/`
- Acid-Fit 3D : `http://localhost:5173/acid-fit/`

Commandes de vérification et de build :

```bash
npm run typecheck     # Contrôle strict des types Vue + TypeScript
npm run lint          # Vérification ESLint
npm run format:check  # Vérification Prettier
npm run test          # Suite de tests unitaires et composants (Vitest)
npm run build         # Build de production multi-pages dans dist/
```

---

## Structure du Projet

```text
Portfolio/
├── .github/workflows/    # Pipelines CI (tests/lint/format/build) et déploiement GitHub Pages
├── acid-fit/             # Point d'entrée HTML autonome pour la version 3D Acid-Fit
├── docs/intent/          # Déclaration d'intention du projet
├── src/
│   ├── acid-fit/         # Scène Three.js procédurale, machines, avatar, contrôleur AABB, HUD & modales
│   ├── components/ide/   # Shell IDE (TitleBar, SidebarExplorer, EditorTabs, CommandPalette, AgentPanel, StatusBar)
│   ├── components/views/ # Vues éditeur (Overview, Projects, ProjectDetail, Stack, Timeline, Contact)
│   ├── composables/      # Logique réactive partagée (useLocale, useTheme, useIdeWorkspace, useCommandPalette, useAgentPanel)
│   ├── data/             # Données typées partagées FR/EN (profile, projects, stack, timeline, agent, i18n/en, localized)
│   ├── types/            # Contrats TypeScript
│   └── utils/            # Fonctions pures (âge dynamique, matching techno word-boundary, liens projets)
├── tests/                # Tests unitaires et composants (51 tests)
└── SPEC.md               # Spécification vivante
```
