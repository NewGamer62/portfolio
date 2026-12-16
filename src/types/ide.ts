export type IdeFileId =
  'overview' | 'projects' | 'stack' | 'timeline' | 'contact' | `project:${string}`

export type IdeFileIcon = 'markdown' | 'folder' | 'typescript' | 'log' | 'json' | 'file'

export interface IdeFileNode {
  id: IdeFileId
  label: string
  path: string
  icon: IdeFileIcon
  children?: IdeFileNode[]
}

export interface IdeTab {
  id: IdeFileId
  label: string
  path: string
  closable: boolean
}

export interface CommandItem {
  id: string
  label: string
  description: string
  category: 'Fichier' | 'Projet' | 'Action'
  keywords: string[]
  targetFileId?: IdeFileId
  externalUrl?: string
  actionId?: 'toggle-theme'
}

export interface AgentPromptPreset {
  id: string
  label: string
  prompt: string
}

export interface AgentActionLink {
  label: string
  fileId?: IdeFileId
  externalUrl?: string
}

export interface AgentMessage {
  id: string
  role: 'assistant' | 'user'
  content: string
  highlights?: string[]
  actions?: AgentActionLink[]
}
