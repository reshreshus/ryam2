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

export interface RealmReference {
  label: string
  to: string
}

export interface Attribute {
  id: string
  name: string
  meaning: string
  icon: Component
  evidence: string[]
  related?: RealmReference[]
}

export type SkillStatus = 'core' | 'learning'

export interface Skill {
  name: string
  status: SkillStatus
}

export interface SkillGroup {
  id: string
  label: string
  skills: Skill[]
}

export interface Interest {
  label: string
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
  portraitAlt: 'RYAM holding a mechanical keyboard, framed as a mystic tarot card',
  lore: 'A seeker of knowledge, builder of worlds, and a dreamer of balance. RYAM walks the path between logic and intuition, turning ideas into reality.',
  summary: 'Full-stack web developer working primarily with Vue, Nuxt, and TypeScript. Currently learning Rust by building WAIFu, a multi-AI desktop chat application with Tauri.',
  coreStack: ['Vue 3', 'Nuxt', 'TypeScript', 'Tauri', 'Rust'],
  cvUrl: null as string | null,
}

export const attributes: Attribute[] = [
  {
    id: 'intelligence',
    name: 'Intelligence',
    meaning: 'Knowledge and problem-solving',
    icon: Brain,
    evidence: [
      'Designing a multi-provider AI chat architecture for WAIFu',
      'Studying computer science fundamentals alongside web work',
    ],
    related: [{ label: 'Knowledge Garden', to: '/knowledge' }],
  },
  {
    id: 'creativity',
    name: 'Creativity',
    meaning: 'Art, music, and experimentation',
    icon: Palette,
    evidence: [
      'Hand-drew the original RYAM concept this realm grew from',
      'Curates psychedelic, ambient, and experimental electronic music',
    ],
    related: [
      { label: 'Gallery', to: '/gallery' },
      { label: 'Soundscape', to: '/soundscape' },
    ],
  },
  {
    id: 'craftsmanship',
    name: 'Craftsmanship',
    meaning: 'Programming and engineering',
    icon: Hammer,
    evidence: [
      'Full-stack development with Vue, Nuxt, and TypeScript',
      'Building WAIFu with Tauri, Rust, Vue 3, Pinia, and OpenRouter',
    ],
    related: [{ label: 'Workshop', to: '/workshop' }],
  },
  {
    id: 'wisdom',
    name: 'Wisdom',
    meaning: 'Accumulated experience and lessons',
    icon: Feather,
    evidence: [
      'Draws on philosophy and psychology as lenses for building and living',
    ],
    related: [{ label: 'Chronicles', to: '/chronicles' }],
  },
  {
    id: 'discipline',
    name: 'Discipline',
    meaning: 'Habits and consistency',
    icon: Target,
    evidence: [
      'Learning Rust by shipping a real project rather than tutorials alone',
      'Keeps a meditation and balanced-life practice',
    ],
    related: [{ label: 'Quest Log', to: '/quests' }],
  },
  {
    id: 'exploration',
    name: 'Exploration',
    meaning: 'New technologies and experiences',
    icon: Compass,
    evidence: [
      'Daily driver: Arch Linux and Neovim, configured by hand',
      'Exploring AI interfaces and local-first applications',
    ],
  },
]

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    label: 'Languages',
    skills: [
      { name: 'TypeScript', status: 'core' },
      { name: 'JavaScript', status: 'core' },
      { name: 'Rust', status: 'learning' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    skills: [
      { name: 'Vue 3', status: 'core' },
      { name: 'Nuxt', status: 'core' },
      { name: 'Pinia', status: 'core' },
      { name: 'Tailwind CSS', status: 'core' },
    ],
  },
  {
    id: 'backend-desktop',
    label: 'Backend & Desktop',
    skills: [
      { name: 'Node.js', status: 'core' },
      { name: 'Nitro', status: 'core' },
      { name: 'Tauri', status: 'learning' },
    ],
  },
  {
    id: 'ai',
    label: 'AI',
    skills: [
      { name: 'OpenRouter', status: 'core' },
      { name: 'LLM interfaces', status: 'learning' },
    ],
  },
  {
    id: 'environment',
    label: 'Environment',
    skills: [
      { name: 'Arch Linux', status: 'core' },
      { name: 'Neovim', status: 'core' },
      { name: 'Git', status: 'core' },
    ],
  },
]

export const interests: Interest[] = [
  { label: 'Linux & open source', icon: Terminal },
  { label: 'Software architecture', icon: Code },
  { label: 'Music & sound', icon: Music },
  { label: 'Tarot & mysticism', icon: Moon },
  { label: 'Anime & art', icon: Palette },
  { label: 'Nature & psychedelia', icon: Leaf },
  { label: 'Explore · Learn · Build', icon: InfinityIcon },
  { label: 'A balanced life', icon: Scale },
]

export const experience: ExperienceEntry[] = []
