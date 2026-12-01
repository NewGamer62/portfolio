# Task List: Portfolio Web IDE IA (Noa Gaillard)

Chaque tâche se termine par un commit atomique au format Conventional Commits après exécution des vérifications.

---

## Task 1: Initialiser le dépôt Git et la toolchain Vue 3 + Vite + TS + Tailwind v4

**Description:** Initialiser le dépôt Git local sur la branche `main`, configurer `.gitignore`, initialiser le projet Node/Vite avec Vue 3, TypeScript strict, Tailwind CSS v4 (`@tailwindcss/vite`), `lucide-vue-next`, ESLint (flat config), Prettier et Vitest (`@vue/test-utils` + `happy-dom`), et configurer `base: '/portfolio/'` pour le build GitHub Pages.

**Acceptance criteria:**
- [x] `package.json` contient tous les scripts définis dans `SPEC.md` (`dev`, `typecheck`, `build`, `preview`, `test`, `test:coverage`, `lint`, `format:check`).
- [x] `vite.config.ts` applique `base: command === 'build' ? '/portfolio/' : '/'` et l'alias `@` vers `./src`.
- [x] `tsconfig.json` active `strict: true` et `vue-tsc --noEmit` passe sans erreur sur le squelette initial.
- [x] Commit atomique `chore(init): scaffold vue 3 typescript tailwind vite project`.

**Verification:**
- [x] Tests pass: `npm run test` (au moins un smoke test initial ou config `--passWithNoTests` puis tests réels en Task 2)
- [x] Typecheck & Lint: `npm run typecheck && npm run lint && npm run format:check`
- [x] Build succeeds: `npm run build`

**Dependencies:** None

**Files likely touched:**
- `.gitignore`
- `package.json`
- `tsconfig.json`
- `vite.config.ts`
- `eslint.config.js`
- `index.html`

**Estimated scope:** Medium (5-6 files)

---

## Task 2: Définir les contrats TypeScript, utilitaires et couche de données fusionnée

**Description:** Créer les types de l'IDE et du portfolio (`src/types/ide.ts`, `src/types/portfolio.ts`), l'utilitaire de calcul dynamique de l'âge (`src/utils/age.ts`), et les fichiers de données (`src/data/profile.ts`, `src/data/projects.ts`, `src/data/stack.ts`, `src/data/timeline.ts`, `src/data/agent.ts`) en fusionnant WordPress et Obsidian. Ajouter les tests unitaires de l'âge et d'intégrité des données.

**Acceptance criteria:**
- [x] Les 8 projets phares (`NaturSQL`, `PixelHub`, `Noa-Cockpit-MCP`, `Repo-Doctor`, `Project206Saas`, `FootNow`, `HeatTrainer`, `AstroPhoto`) et les 2 réalisations complémentaires (`Éditeur de Magasin`, `Sabre Olympique`) sont typés avec liens, stack, résumé et points clés.
- [x] `calculateAge('2006-10-02', refDate)` est testé avant et après le 2 octobre.
- [x] Un test d'intégrité vérifie l'unicité des IDs, la présence des URLs valides et l'absence de données sensibles (mot de passe WordPress, téléphone).
- [x] Commit atomique `feat(data): add typed portfolio data model and integrity tests`.

**Verification:**
- [x] Tests pass: `npm run test`
- [x] Typecheck & Build: `npm run typecheck && npm run lint && npm run build`

**Dependencies:** Task 1

**Files likely touched:**
- `src/types/ide.ts`
- `src/types/portfolio.ts`
- `src/utils/age.ts`
- `src/data/profile.ts`
- `src/data/projects.ts`
- `src/data/stack.ts`
- `src/data/timeline.ts`
- `tests/unit/data-integrity.spec.ts`

**Estimated scope:** Medium (split si nécessaire en 2 sous-commits data/tests)

---

## Checkpoint: After Tasks 1-2 (Foundation)
- [x] `npm run typecheck && npm run lint && npm run test && npm run build` passent à 0 erreur
- [x] Aucun secret ou PII non souhaitée dans les fichiers suivis par Git

---

## Task 3: Implémenter `useIdeWorkspace`, le shell IDE et la vue `OverviewView` (`README.md`)

**Description:** Créer le composable `useIdeWorkspace.ts` (gestion des onglets ouverts, onglet actif, ouverture de projet dans un onglet dédié, fermeture avec fallback propre), les composants du shell IDE (`TitleBar.vue`, `SidebarExplorer.vue`, `EditorTabs.vue`, `StatusBar.vue`) et la vue d'accueil `OverviewView.vue` correspondant à `README.md` (Hero, pitch Fullstack & IA, disponibilité stage mars 2027, accès rapides Projets & CV PDF `CV-as-Code`).

**Acceptance criteria:**
- [x] `README.md` est ouvert par défaut au lancement et présente immédiatement le profil et les boutons d'action sans barrière de lecture.
- [x] Cliquer un fichier dans `SidebarExplorer` l'ouvre sans doublon dans `EditorTabs` et active la vue associée.
- [x] Les tests unitaires de `useIdeWorkspace.ts` couvrent ouverture, déduplication, fermeture et fallback.
- [x] Commit atomique `feat(ide): add workspace composable, ide shell and overview view`.

**Verification:**
- [x] Tests pass: `npm run test`
- [x] Typecheck & Build: `npm run typecheck && npm run lint && npm run build`

**Dependencies:** Task 2

**Files likely touched:**
- `src/composables/useIdeWorkspace.ts`
- `src/components/ide/TitleBar.vue`
- `src/components/ide/SidebarExplorer.vue`
- `src/components/ide/EditorTabs.vue`
- `src/components/ide/StatusBar.vue`
- `src/components/views/OverviewView.vue`
- `tests/unit/useIdeWorkspace.spec.ts`

**Estimated scope:** Medium

---

## Task 4: Implémenter l'explorateur et les vues Projets (`ProjectsView` & `ProjectDetailView`)

**Description:** Créer la vue catalogue `ProjectsView.vue` (filtrable par catégorie et technologie, distinction entre les 8 études de cas phares et les réalisations complémentaires) ainsi que `ProjectDetailView.vue` pour inspecter chaque projet comme un fichier sous `projects/<slug>.md` (contexte, architecture, stack, résultats, liens GitHub/démo). Brancher l'ouverture d'un projet depuis l'explorateur et depuis la grille.

**Acceptance criteria:**
- [x] Le filtrage par catégorie/techno met à jour la liste en temps réel sans rechargement.
- [x] Cliquer sur un projet ouvre un onglet `projects/<slug>.md` affichant sa fiche complète.
- [x] Test composant `@vue/test-utils` vérifiant le filtrage et l'ouverture d'une fiche projet.
- [x] Commit atomique `feat(projects): add filterable projects view and case study detail view`.

**Verification:**
- [x] Tests pass: `npm run test`
- [x] Typecheck & Build: `npm run typecheck && npm run lint && npm run build`

**Dependencies:** Task 3

**Files likely touched:**
- `src/components/views/ProjectsView.vue`
- `src/components/views/ProjectDetailView.vue`
- `src/components/ide/SidebarExplorer.vue`
- `src/App.vue`
- `tests/components/ProjectsView.spec.ts`

**Estimated scope:** Medium (5 files)

---

## Task 5: Implémenter `StackView`, `TimelineView` et `ContactView`

**Description:** Créer les vues correspondant aux fichiers `stack.config.ts` (`StackView.vue` : 5 catégories de technologies avec niveau/contexte d'usage et lien vers les projets associés), `parcours.log` (`TimelineView.vue` : formation BUT 3 IUT de Calais, stage BUT 2 Project206Saas, réalisations marquantes) et `contact.json` (`ContactView.vue` : bloc 100% statique avec copie d'email `noagaillard0210@gmail.com`, `mailto:`, GitHub, LinkedIn et téléchargement CV PDF `CV-as-Code`).

**Acceptance criteria:**
- [x] `StackView.vue` affiche les 5 pôles techniques à jour (incluant Go, .NET 10, MCP, Typst, Docker/K8s, Vue 3, Python/Ollama).
- [x] `ContactView.vue` permet de copier l'adresse `noagaillard0210@gmail.com` dans le presse-papiers avec retour visuel accessible.
- [x] Tests composants vérifiant le rendu des 3 vues et la copie d'email.
- [x] Commit atomique `feat(views): add stack, timeline and static contact views`.

**Verification:**
- [x] Tests pass: `npm run test`
- [x] Typecheck & Build: `npm run typecheck && npm run lint && npm run build`

**Dependencies:** Task 3

**Files likely touched:**
- `src/components/views/StackView.vue`
- `src/components/views/TimelineView.vue`
- `src/components/views/ContactView.vue`
- `src/App.vue`
- `tests/components/ContactView.spec.ts`

**Estimated scope:** Medium (5 files)

---

## Checkpoint: After Tasks 3-5 (Core Portfolio)
- [x] `npm run typecheck && npm run lint && npm run test && npm run build` passent à 0 erreur
- [x] Toutes les vues principales sont navigables depuis la barre latérale et les onglets

---

## Task 6: Implémenter `CommandPalette` (`Ctrl+K`) et `AgentPanel` (AI Assistant local)

**Description:** Créer les données et composables `src/data/agent.ts`, `src/composables/useCommandPalette.ts` et `src/composables/useAgentPanel.ts`, puis les composants `CommandPalette.vue` (raccourci clavier `Ctrl+K` / `Cmd+K`, navigation flèches + `Enter` + `Escape`) et `AgentPanel.vue` (panneau droit rétractable avec prompts rapides et recherche locale déterministe renvoyant des liens cliquables vers les onglets/projets).

**Acceptance criteria:**
- [x] `Ctrl+K` / `Cmd+K` ouvre la Command Palette, filtre fichiers/projets/technos et navigue vers la cible sélectionnée.
- [x] `AgentPanel` répond instantanément aux 4 prompts rapides et aux mots-clés libres (ex: `ollama`, `go`, `stage`, `docker`) sans aucune requête réseau ni clé API.
- [x] Tests unitaires pour `useCommandPalette` et `useAgentPanel`.
- [x] Commit atomique `feat(ai-ide): add command palette and deterministic agent assistant panel`.

**Verification:**
- [x] Tests pass: `npm run test`
- [x] Typecheck & Build: `npm run typecheck && npm run lint && npm run build`

**Dependencies:** Task 4, Task 5

**Files likely touched:**
- `src/data/agent.ts`
- `src/composables/useCommandPalette.ts`
- `src/composables/useAgentPanel.ts`
- `src/components/ide/CommandPalette.vue`
- `src/components/ide/AgentPanel.vue`
- `tests/unit/agentAndPalette.spec.ts`

**Estimated scope:** Medium

---

## Task 7: Finaliser responsive mobile, accessibilité et audit navigateur (`/browser`)

**Description:** Ajuster le shell IDE sous `768px` (tiroirs escamotables pour l'explorateur et le panneau AI Assistant, barre d'onglets scrollable, cibles tactiles >= 44px), vérifier le contraste WCAG 2.2 AA et la navigation clavier, puis lancer `vite preview` et auditer en réel via le subagent `browser` sur desktop (`1440x900`) et mobile (`390x844`). Arrêter le serveur local immédiatement après vérification.

**Acceptance criteria:**
- [x] Zéro erreur console, zéro débordement horizontal sur `1440px` et `390px`.
- [x] Tous les flux principaux (onglets, filtres projets, Command Palette, panneau AI Assistant, copie email) fonctionnent dans le navigateur.
- [x] Processus `vite preview` arrêté après audit (`system_free_port` / `manage_task`).
- [x] Commit atomique `fix(ui): polish mobile drawers, accessibility and responsive layout`.

**Verification:**
- [x] Tests pass: `npm run test && npm run typecheck && npm run lint && npm run build`
- [x] Manual/Browser check: Audit visuel desktop + mobile via subagent `browser`

**Dependencies:** Task 6

**Files likely touched:**
- `src/App.vue`
- `src/components/ide/TitleBar.vue`
- `src/components/ide/SidebarExplorer.vue`
- `src/components/ide/AgentPanel.vue`
- `src/assets/main.css`

**Estimated scope:** Medium (5 files)

---

## Checkpoint: After Tasks 6-7 (IDE IA & Browser Verification)
- [x] Rendu desktop et mobile validé visuellement sans erreur console
- [x] `npm run test:coverage` et `npm run build` passent proprement

---

## Task 8: Rédiger le `README.md`, configurer CI/CD GitHub Actions et déployer sur GitHub Pages

**Description:** Rédiger un `README.md` conforme aux standards portfolio (badges CI/Stack/Licence, aperçu visuel, pitch, stack technique, démarrage rapide), ajouter `.github/workflows/ci.yml` et `.github/workflows/deploy.yml`, exécuter un audit anti-leak (`poucave-pas-tout`), créer le dépôt GitHub `NewGamer62/portfolio`, pousser les commits atomiques et vérifier le déploiement live sur `https://newgamer62.github.io/portfolio/`.

**Acceptance criteria:**
- [ ] `.github/workflows/ci.yml` exécute `lint`, `typecheck`, `test` et `build`.
- [ ] `.github/workflows/deploy.yml` déploie `dist/` sur GitHub Pages.
- [ ] Audit anti-leak validé (0 secret, 0 mot de passe WordPress, 0 téléphone perso).
- [ ] URL `https://newgamer62.github.io/portfolio/` accessible en HTTPS avec code 200.
- [ ] Commits atomiques `ci(github): add ci and github pages deploy workflows` et `docs(readme): add portfolio documentation`.

**Verification:**
- [ ] Build & Checks: `npm run lint && npm run typecheck && npm run test && npm run build`
- [ ] Browser check: Vérifier `https://newgamer62.github.io/portfolio/` en ligne

**Dependencies:** Task 7

**Files likely touched:**
- `README.md`
- `.github/workflows/ci.yml`
- `.github/workflows/deploy.yml`

**Estimated scope:** Small (3 files)

---

## Task 9: Mettre à jour WordPress (`ecv.jrcan.dev`) et synchroniser Obsidian

**Description:** Ajouter un bandeau/lien bien visible sur le template WordPress `twentytwentyfour//home` (`https://ecv.jrcan.dev/noagaillard/`) pointant vers le nouveau portfolio `https://newgamer62.github.io/portfolio/` (en respectant les règles WP : `timeout=30`, CSS inline uniquement, `&#8209;` si besoin), puis créer/mettre à jour la fiche projet dans le coffre Obsidian (`01 - Projets/Portfolio-IDE-IA.md` + `Index-Projets.md`) via les outils MCP `noa-cockpit-mcp`.

**Acceptance criteria:**
- [ ] Le bandeau/lien sur `ecv.jrcan.dev/noagaillard/` s'affiche proprement sans casse du FSE existant.
- [ ] La fiche Obsidian suit la gouvernance (`Index-Projets`, zéro God Node `Accueil`, tags et tâches à jour).
- [ ] Bilan final vérifié avec le subagent `browser` sur le WordPress mis à jour.

**Verification:**
- [ ] Browser check: Vérifier le rendu du lien sur `https://ecv.jrcan.dev/noagaillard/`

**Dependencies:** Task 8

**Files likely touched:**
- WordPress template `twentytwentyfour//home` (via REST API Python)
- `01 - Projets/Portfolio-IDE-IA.md` (Obsidian Vault)
- `01 - Projets/Index-Projets.md` (Obsidian Vault)

**Estimated scope:** Small (3 targets)

---

## Checkpoint: Complete
- [ ] Tous les critères de succès de `SPEC.md` sont remplis
- [ ] Arbre Git propre et synchronisé avec `NewGamer62/portfolio`
