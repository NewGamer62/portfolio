# Implementation Plan: Portfolio Web IDE IA (Noa Gaillard)

## Overview

Application web statique en Vue 3.5+, TypeScript strict et Tailwind CSS v4 (build Vite 6) simulant une interface d'IDE dédié IA (façon Antigravity / Cursor), destinée à valider l'obligation de portfolio web de l'IUT (BUT 3) et à convaincre des recruteurs tech pour le stage de fin d'études (14 à 16 semaines dès mars 2027). Les données fusionnent le contenu existant du WordPress (`ecv.jrcan.dev/noagaillard/`) avec les fiches à jour du coffre Obsidian. Le projet sera hébergé gratuitement sur GitHub Pages dans un nouveau dépôt dédié `NewGamer62/portfolio`, avec un historique de commits atomiques Conventional Commits.

## Architecture Decisions

- **Base URL GitHub Pages sous sous-chemin :** Configuration de `vite.config.ts` avec `base: command === 'build' ? '/portfolio/' : '/'` pour que le build déployé sur `https://newgamer62.github.io/portfolio/` résolve correctement tous les chunks JS/CSS et assets statiques sans erreur 404.
- **Gestion d'état par composables Vue sans Pinia :** L'état de l'IDE (onglets ouverts, onglet actif, panneau AI Assistant, Command Palette, filtre projets) est géré par 3 composables dédiés (`useIdeWorkspace.ts`, `useCommandPalette.ts`, `useAgentPanel.ts`). Aucune dépendance Pinia superflue.
- **Couche données typée et vérifiée par tests :** Les contenus (profil, 8 projets phares + 2 complémentaires, 5 catégories de stack, chronologie académique/pro, base de connaissances de l'assistant) vivent dans `src/data/*.ts`, typés par `src/types/*.ts` et vérifiés automatiquement par un test d'intégrité Vitest.
- **Design IDE IA sobre, lisible et accessible (WCAG 2.2 AA) :** Palette sombre graphite/zinc (`#09090b`, `#111114`, `#18181b`) avec accents cyan/émeraude. Typographie monospace réservée aux métadonnées IDE (onglets, arborescence, status bar) et sans-serif claire pour le contenu éditorial. En dessous de `768px`, l'explorateur et le panneau AI Assistant basculent en tiroirs mobiles pour préserver 100% de la largeur de lecture.
- **Sécurité et hygiène Git (`poucave-pas-tout`) :** Aucun secret, aucun mot de passe d'application WordPress et aucun numéro de téléphone personnel dans le code ou l'historique Git. L'âge affiché est calculé dynamiquement depuis le `02/10/2006`.

## Dependency Graph

```text
Task 1: Init Git + Vite/Vue/TS/Tailwind/ESLint/Prettier/Vitest
   │
   ▼
Task 2: Types + Couche Données (Obsidian + WP) + Tests d'intégrité
   │
   ├──► Task 3: Composable Workspace + Shell IDE + Vue README.md (Overview)
   │       │
   │       ├──► Task 4: Explorateur Projets + ProjectsView + ProjectDetailView
   │       │
   │       └──► Task 5: StackView + TimelineView + ContactView
   │               │
   │               ▼
   │            Task 6: CommandPalette (Ctrl+K) + AgentPanel (AI Assistant local)
   │               │
   │               ▼
   │            Task 7: Responsive Mobile Drawers + Accessibilité + Audit /browser
   │               │
   │               ▼
   │            Task 8: README.md + CI/CD GitHub Actions + Déploiement GitHub Pages
   │               │
   │               ▼
   └──────────► Task 9: Lien sur WordPress ecv.jrcan.dev + Sync fiche Obsidian
```

## Task List

### Phase 1: Foundation & Data
- [ ] Task 1: Initialiser le dépôt Git et la toolchain Vue 3 + Vite + TS + Tailwind v4 + Qualité
- [ ] Task 2: Définir les contrats TypeScript, les utilitaires et la couche de données fusionnée

### Checkpoint: Foundation
- [ ] `npm run typecheck`, `npm run lint`, `npm run test` et `npm run build` passent à 0 erreur
- [ ] Les données projets/stack reflètent fidèlement WordPress + Obsidian sans secret ni PII sensible

### Phase 2: IDE Shell & Portfolio Views
- [ ] Task 3: Implémenter `useIdeWorkspace`, le shell IDE (`TitleBar`, `SidebarExplorer`, `EditorTabs`, `StatusBar`) et la vue `OverviewView` (`README.md`)
- [ ] Task 4: Implémenter `ProjectsView` (filtrable) et `ProjectDetailView` (fiches détaillées dans `projects/`)
- [ ] Task 5: Implémenter `StackView` (`stack.config.ts`), `TimelineView` (`parcours.log`) et `ContactView` (`contact.json`)

### Checkpoint: Core Portfolio
- [ ] Tous les onglets s'ouvrent, basculent et se ferment sans erreur
- [ ] Les 8 études de cas, les 5 pôles de stack, le parcours et le contact statique sont navigables et testés

### Phase 3: AI IDE Features & Responsive Polish
- [ ] Task 6: Implémenter `CommandPalette` (`Ctrl+K` / `Cmd+K`) et `AgentPanel` (assistant IA local déterministe)
- [ ] Task 7: Finaliser les tiroirs mobiles (`< 768px`), l'accessibilité clavier et valider le rendu via `/browser`

### Checkpoint: IDE IA & Browser Verification
- [ ] Aucun débordement horizontal ni erreur console en `1440px` et `390px`
- [ ] Navigation complète possible au clavier (`Tab`, `Ctrl+K`, `Escape`)

### Phase 4: Ship, WordPress & Obsidian
- [ ] Task 8: Rédiger le `README.md` vitrine, configurer CI/CD GitHub Actions, créer `NewGamer62/portfolio` et déployer sur GitHub Pages
- [ ] Task 9: Ajouter le lien vers le portfolio déployé sur WordPress (`ecv.jrcan.dev/noagaillard/`) et synchroniser Obsidian

### Checkpoint: Complete
- [ ] Tous les critères de succès de `SPEC.md` sont vérifiés en production
- [ ] Historique Git composé uniquement de commits atomiques propres

## Risks and Mitigations

| Risk | Impact | Mitigation |
| :--- | :--- | :--- |
| Assets 404 sur GitHub Pages `/portfolio/` | High | Configurer `base: '/portfolio/'` pour `build` dans `vite.config.ts` et vérifier avec `vite preview` |
| Esthétique IDE trop complexe pour un recruteur pressé | High | Ouvrir `README.md` par défaut avec pitch clair, métriques stage 2027 et boutons d'action immédiats vers Projets et CV |
| Surcharge ou casse layout sur mobile (`390px`) | Med | Masquer les barres latérales par défaut sous `768px` au profit de tiroirs dédiés et vérifier via `/browser` |
| Fuite accidentelle d'identifiants WordPress ou téléphone | High | `.gitignore` strict, zéro secret dans le code, audit anti-leak avant tout `git push` |
| Commit monolithique hors contrainte | Med | 1 tâche = 1 commit atomique Conventional Commit après validation des checks |

## Open Questions

Aucune question ouverte bloquante : toutes les décisions (dépôt dédié `NewGamer62/portfolio`, 8 projets phares, contact 100% statique, email `noagaillard0210@gmail.com`) ont été validées dans `SPEC.md`.
