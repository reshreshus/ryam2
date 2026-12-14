import type { Component } from 'vue'
import {
  Brain,
  Code,
  Compass,
  Feather,
  Hammer,
  Infinity as InfinityIcon,
  Leaf,
  Moon,
  Music,
  Palette,
  Scale,
  Target,
  Terminal,
} from '@lucide/vue'
import type { RealmId } from '~/utils/realms'

export interface AttributeRelated {
  realmId: RealmId
  to: string
}

export interface Attribute {
  id: string
  icon: Component
  related?: AttributeRelated[]
}

export type SkillStatus = 'core' | 'learning'

export interface Skill {
  name: string
  status: SkillStatus
}

export interface SkillGroup {
  id: string
  skills: Skill[]
}

export interface Interest {
  id: string
  icon: Component
}

export interface ExperienceEntry {
  id: string
  role: string
  organization: string
  period: string
  summary: string
  stack: string[]
}

export const profile = {
  portrait: '/images/character-portrait.webp',
  coreStack: ['Vue 3', 'Nuxt', 'TypeScript', 'Tauri', 'Rust'],
  cvUrl: null as string | null,
}

export const attributes: Attribute[] = [
  {
    id: 'intelligence',
    icon: Brain,
    related: [{ realmId: 'knowledge', to: '/knowledge' }],
  },
  {
    id: 'creativity',
    icon: Palette,
    related: [
      { realmId: 'gallery', to: '/gallery' },
      { realmId: 'soundscape', to: '/soundscape' },
    ],
  },
  {
    id: 'craftsmanship',
    icon: Hammer,
    related: [{ realmId: 'workshop', to: '/workshop' }],
  },
  {
    id: 'wisdom',
    icon: Feather,
    related: [{ realmId: 'chronicles', to: '/chronicles' }],
  },
  {
    id: 'discipline',
    icon: Target,
    related: [{ realmId: 'quests', to: '/quests' }],
  },
  {
    id: 'exploration',
    icon: Compass,
  },
]

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    skills: [
      { name: 'TypeScript', status: 'core' },
      { name: 'JavaScript', status: 'core' },
      { name: 'Rust', status: 'learning' },
    ],
  },
  {
    id: 'frontend',
    skills: [
      { name: 'Vue 3', status: 'core' },
      { name: 'Nuxt', status: 'core' },
      { name: 'Pinia', status: 'core' },
      { name: 'Tailwind CSS', status: 'core' },
    ],
  },
  {
    id: 'backend-desktop',
    skills: [
      { name: 'Node.js', status: 'core' },
      { name: 'Nitro', status: 'core' },
      { name: 'Tauri', status: 'learning' },
    ],
  },
  {
    id: 'ai',
    skills: [
      { name: 'OpenRouter', status: 'core' },
      { name: 'LLM interfaces', status: 'learning' },
    ],
  },
  {
    id: 'environment',
    skills: [
      { name: 'Arch Linux', status: 'core' },
      { name: 'Neovim', status: 'core' },
      { name: 'Git', status: 'core' },
    ],
  },
]

export const interests: Interest[] = [
  { id: 'linux', icon: Terminal },
  { id: 'architecture', icon: Code },
  { id: 'music', icon: Music },
  { id: 'tarot', icon: Moon },
  { id: 'anime', icon: Palette },
  { id: 'nature', icon: Leaf },
  { id: 'explore', icon: InfinityIcon },
  { id: 'balance', icon: Scale },
]

export const experience: ExperienceEntry[] = []
