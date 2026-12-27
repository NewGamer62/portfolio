import type { CorridorBounds, GymStation, ObstacleBox } from '@/acid-fit/types/gym'

export const GYM_EYE_HEIGHT = 1.68

export const GYM_CORRIDOR_BOUNDS: CorridorBounds = {
  minX: -8.2,
  maxX: 8.2,
  minZ: -9.8,
  maxZ: 9.8,
}

// Tight AABB collision boxes matched to each object's real footprint (+0.35m player radius)
export const GYM_OBSTACLES: ObstacleBox[] = [
  { id: 'reception', minX: -6.85, maxX: -3.95, minZ: 6.0, maxZ: 7.6 },
  { id: 'guide-avatar', minX: -1.9, maxX: -0.9, minZ: 5.75, maxZ: 6.65 },
  { id: 'devops', minX: 5.05, maxX: 7.75, minZ: 3.55, maxZ: 7.25 },
  { id: 'ai', minX: -8.05, maxX: -4.25, minZ: -0.95, maxZ: 2.55 },
  { id: 'backend', minX: -7.45, maxX: -4.85, minZ: -6.15, maxZ: -3.05 },
  { id: 'databases', minX: 4.55, maxX: 7.55, minZ: -0.95, maxZ: 1.35 },
  { id: 'frontend', minX: 4.45, maxX: 6.75, minZ: -6.75, maxZ: -2.85 },
  { id: 'pr-wall', minX: -1.75, maxX: 1.75, minZ: -10.25, maxZ: -8.75 },
]

export const gymStations: GymStation[] = [
  {
    id: 'welcome',
    order: 0,
    shortLabel: 'Accueil',
    machineName: 'Accueil Acid-Fit',
    skillTitle: 'Présentation & Repères',
    parallelHeadline: 'Échauffement et prise de repères avant la séance',
    parallelBody:
      "Bienvenue chez Acid-Fit. La salle est organisée par zones comme un vrai club : cardio à droite dès l'entrée, poids libres à gauche, machines guidées à droite et mur des PR au fond.",
    guidePrompt:
      "Salut, moi c'est Noa. Balade-toi librement dans la salle ou choisis une zone ci-dessous pour que je te guide.",
    projectSlugs: [],
    machinePosition: { x: -1.4, y: 0, z: 6.2 },
    standPosition: { x: 0, y: GYM_EYE_HEIGHT, z: 8.8 },
    lookAt: { x: -0.8, y: 1.55, z: 6.2 },
  },
  {
    id: 'devops',
    order: 1,
    shortLabel: 'DevOps',
    machineName: 'Zone Cardio',
    skillTitle: 'DevOps, Qualité & Tooling',
    parallelHeadline: 'Endurance, cadence régulière et zéro casse sur la durée',
    parallelBody:
      'Le cardio forge la régularité sur le long terme. Conteneurs Docker reproductibles, tests automatisés et pipelines CI/CD assurent un rythme de livraison fiable à chaque commit.',
    guidePrompt:
      "On commence par la zone cardio à l'entrée : ici, c'est l'endurance, Docker, les tests et la CI/CD.",
    stackCategoryId: 'devops',
    projectSlugs: ['repo-doctor', 'footnow'],
    machinePosition: { x: 6.4, y: 0, z: 5.4 },
    standPosition: { x: 3.6, y: GYM_EYE_HEIGHT, z: 5.4 },
    lookAt: { x: 6.4, y: 1.25, z: 5.4 },
  },
  {
    id: 'ai',
    order: 2,
    shortLabel: 'IA & Data',
    machineName: 'Zone Haltères & Banc',
    skillTitle: 'IA & Traitement de Données',
    parallelHeadline: 'Puissance ciblée et maîtrise technique',
    parallelBody:
      'Aux poids libres, la technique passe avant la force brute. En IA, je privilégie des pipelines maîtrisés : LLMs locaux souverains, garde-fous stricts et serveurs MCP.',
    guidePrompt:
      'Côté poids libres devant le rack à haltères : on passe sur mes projets IA locale, MCP et vision scientifique.',
    stackCategoryId: 'ai',
    projectSlugs: ['natursql', 'astrophoto'],
    machinePosition: { x: -6.2, y: 0, z: 0.8 },
    standPosition: { x: -3.1, y: GYM_EYE_HEIGHT, z: 0.8 },
    lookAt: { x: -6.2, y: 1.05, z: 0.8 },
  },
  {
    id: 'databases',
    order: 3,
    shortLabel: 'Données',
    machineName: 'Presse à Cuisses',
    skillTitle: 'Persistance & Données',
    parallelHeadline: 'Stabilité et intégrité ACID sous pression',
    parallelBody:
      'La presse verrouille la trajectoire pour pousser lourd en sécurité. En base de données, les principes ACID et le choix du bon moteur (SQL, document, cache, graphe) garantissent zéro donnée corrompue.',
    guidePrompt:
      "Direction la presse à cuisses : c'est ici que le nom Acid-Fit prend tout son sens avec la persistance polyglotte.",
    stackCategoryId: 'databases',
    projectSlugs: ['pixelhub', 'footnow'],
    machinePosition: { x: 6.0, y: 0, z: 0.2 },
    standPosition: { x: 3.1, y: GYM_EYE_HEIGHT, z: 0.2 },
    lookAt: { x: 6.0, y: 1.2, z: 0.2 },
  },
  {
    id: 'backend',
    order: 4,
    shortLabel: 'Backend',
    machineName: 'Cage à Squat',
    skillTitle: 'Backend & Langages',
    parallelHeadline: 'Encaisser la charge sans plier',
    parallelBody:
      "Le squat, c'est la fondation qui supporte toute la séance. Côté code, c'est pareil : des APIs typées, des CLIs rapides et des architectures propres qui tiennent la charge sans s'effondrer.",
    guidePrompt:
      'On passe à la cage à squat pour les fondations backend : TypeScript, Python, C#/.NET et Go.',
    stackCategoryId: 'backend',
    projectSlugs: ['repo-doctor', 'devctl-mcp'],
    machinePosition: { x: -6.2, y: 0, z: -4.6 },
    standPosition: { x: -3.1, y: GYM_EYE_HEIGHT, z: -4.6 },
    lookAt: { x: -6.2, y: 1.45, z: -4.6 },
  },
  {
    id: 'frontend',
    order: 5,
    shortLabel: 'Frontend',
    machineName: 'Poulie Vis-à-Vis',
    skillTitle: 'Frontend & Mobile',
    parallelHeadline: 'Précision du geste, contrôle et finition visible',
    parallelBody:
      'Aux doubles poulies, tout se joue sur la tension constante et la propreté du mouvement. Sur le front et le mobile, même exigence : interfaces fluides, responsives et lisibles sans superflu.',
    guidePrompt:
      'Cap sur les doubles poulies pour toute la partie interfaces web et applications mobiles.',
    stackCategoryId: 'frontend',
    projectSlugs: ['heat-trainer', 'project206-saas', 'alto-messenger'],
    machinePosition: { x: 5.6, y: 0, z: -4.8 },
    standPosition: { x: 2.8, y: GYM_EYE_HEIGHT, z: -4.8 },
    lookAt: { x: 5.6, y: 1.45, z: -4.8 },
  },
  {
    id: 'pr-wall',
    order: 6,
    shortLabel: 'PR & CV',
    machineName: 'Mur des PR & Sortie',
    skillTitle: 'Projets, Parcours & Contact',
    parallelHeadline: 'Tableau des records personnels et prise de contact',
    parallelBody:
      'Fin de séance devant le mur des PR : retrouve toutes mes études de cas, mon parcours BUT 3 / Stage 2027 et mon CV PDF téléchargeable en un clic.',
    guidePrompt:
      'Dernier arrêt devant le mur des PR : toutes mes études de cas, mon parcours et mon CV t’attendent ici.',
    projectSlugs: [
      'natursql',
      'pixelhub',
      'devctl-mcp',
      'repo-doctor',
      'project206-saas',
      'footnow',
      'heat-trainer',
      'astrophoto',
    ],
    machinePosition: { x: 0, y: 0, z: -10.5 },
    standPosition: { x: 0, y: GYM_EYE_HEIGHT, z: -6.8 },
    lookAt: { x: 0, y: 1.85, z: -10.8 },
  },
]
