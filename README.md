# Portfolio Web - Noa Gaillard (Interface IDE IA)

[![CI](https://github.com/NewGamer62/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/NewGamer62/portfolio/actions/workflows/ci.yml)
[![Deploy to GitHub Pages](https://github.com/NewGamer62/portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/NewGamer62/portfolio/actions/workflows/deploy.yml)
![Vue 3](https://img.shields.io/badge/Vue_3.5+-4FC08D?style=flat-square&logo=vuedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript_Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_6-646CFF?style=flat-square&logo=vite&logoColor=white)

Portfolio web statique conçu avec une interface d'IDE dédié IA (façon Antigravity / Cursor), réalisé dans le cadre du BUT 3 Informatique (IUT de Calais) et pour la recherche d'un stage de fin d'études (14 à 16 semaines dès mars 2027).

**Site en ligne :** [https://newgamer62.github.io/portfolio/](https://newgamer62.github.io/portfolio/)

---

## Pitch & Fonctionnalités

L'interface reprend les repères d'un environnement de développement moderne tout en restant immédiatement lisible pour un recruteur ou un jury non-développeur :

- **Accueil éditorial (`README.md`) :** Présentation directe, disponibilité stage mars 2027, âge calculé dynamiquement, repères clés et accès direct au CV PDF (`CV-as-Code`).
- **Explorateur de fichiers & onglets (`projects/`, `stack.config.ts`, `parcours.log`, `contact.json`) :** Ouverture, bascule et fermeture d'onglets sans rechargement.
- **Études de cas filtrables :** 8 projets phares (`NaturSQL`, `PixelHub`, `Noa Cockpit MCP`, `Repo-Doctor`, `Project206 SaaS`, `FootNow`, `HeatTrainer`, `AstroPhoto`) et 2 réalisations complémentaires, filtrables par catégorie et par technologie.
- **Assistant IA local (100% déterministe) :** Panneau rétractable avec prompts rapides et recherche locale sans aucun appel API externe ni clé secrète.
- **Command Palette (`Ctrl+K` / `Cmd+K`) :** Navigation instantanée au clavier entre fichiers, projets et liens externes.
- **Responsive mobile :** Tiroirs dédiés sous `768px` pour l'explorateur et l'assistant IA, avec contraste WCAG 2.2 AA.

---

## Stack Technique

- **Frontend :** Vue 3.5+ (`<script setup lang="ts">`, Composition API), TypeScript 5.x (`strict: true`), Tailwind CSS v4, `lucide-vue-next`
- **Build & Tooling :** Node.js 24, Vite 6 (`base: '/portfolio/'` en production), `vue-tsc`
- **Qualité & Tests :** Vitest, `@vue/test-utils`, `happy-dom`, ESLint (flat config), Prettier
- **Déploiement :** 100% statique via GitHub Actions vers GitHub Pages

---

## Démarrage Rapide

```bash
git clone https://github.com/NewGamer62/portfolio.git
cd portfolio
npm install
npm run dev
```

Commandes de vérification et de build :

```bash
npm run typecheck     # Contrôle strict des types Vue + TypeScript
npm run lint          # Vérification ESLint
npm run format:check  # Vérification Prettier
npm run test          # Suite de tests unitaires et composants (Vitest)
npm run build         # Build de production dans dist/
```

---

## Structure du Projet

```text
Portfolio/
├── .github/workflows/    # Pipelines CI (tests/lint/build) et déploiement GitHub Pages
├── docs/intent/          # Déclaration d'intention du projet
├── src/
│   ├── components/ide/   # Shell IDE (TitleBar, SidebarExplorer, EditorTabs, CommandPalette, AgentPanel, StatusBar)
│   ├── components/views/ # Vues éditeur (Overview, Projects, ProjectDetail, Stack, Timeline, Contact)
│   ├── composables/      # Logique réactive (useIdeWorkspace, useCommandPalette, useAgentPanel)
│   ├── data/             # Données typées (profil, projets, stack, parcours, assistant local)
│   ├── types/            # Contrats TypeScript
│   └── utils/            # Fonctions pures (calcul dynamique de l'âge)
├── tests/                # Tests unitaires et composants
└── SPEC.md               # Spécification vivante
```
