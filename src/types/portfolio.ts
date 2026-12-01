export type ProjectCategory = 'ia' | 'backend' | 'fullstack' | 'mobile' | 'tooling' | 'frontend'

export interface ProfileInfo {
  name: string
  handle: string
  birthDate: string
  role: string
  tagline: string
  location: string
  education: string
  availability: string
  bio: string
  email: string
  githubUrl: string
  linkedinUrl: string
  cvPdfUrl: string
}

export interface ProjectItem {
  id: string
  slug: string
  title: string
  subtitle: string
  category: ProjectCategory
  featured: boolean
  year: string
  context: string
  summary: string
  architecture: string
  stack: string[]
  highlights: string[]
  repoUrl?: string
  liveUrl?: string
  docsUrl?: string
}

export interface StackItem {
  name: string
  level: 'Quotidien' | 'Avancé' | 'Intermédiaire'
  usage: string
}

export interface StackCategory {
  id: string
  title: string
  description: string
  items: StackItem[]
}

export interface TimelineEntry {
  id: string
  period: string
  title: string
  organization: string
  location: string
  type: 'formation' | 'experience' | 'projet'
  summary: string
  highlights: string[]
  stack: string[]
}
