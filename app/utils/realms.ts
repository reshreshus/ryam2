import type { Component } from 'vue'
import {
  Compass,
  Hammer,
  Headphones,
  ScrollText,
  Sparkles,
  Store,
  Swords,
  UserRound,
} from '@lucide/vue'

export interface RealmLink {
  id: string
  label: string
  blurb: string
  to: string
  icon: Component
}

export const realms: RealmLink[] = [
  {
    id: 'character',
    label: 'Character',
    blurb: 'About me',
    to: '/character',
    icon: UserRound,
  },
  {
    id: 'workshop',
    label: 'Workshop',
    blurb: 'Projects',
    to: '/workshop',
    icon: Hammer,
  },
  {
    id: 'knowledge',
    label: 'Knowledge',
    blurb: 'Explore',
    to: '/knowledge',
    icon: Compass,
  },
  {
    id: 'chronicles',
    label: 'Chronicles',
    blurb: 'Blog',
    to: '/chronicles',
    icon: ScrollText,
  },
  {
    id: 'gallery',
    label: 'Gallery',
    blurb: 'Art',
    to: '/gallery',
    icon: Sparkles,
  },
  {
    id: 'soundscape',
    label: 'Soundscape',
    blurb: 'Music',
    to: '/soundscape',
    icon: Headphones,
  },
  {
    id: 'quests',
    label: 'Quests',
    blurb: 'Goals',
    to: '/quests',
    icon: Swords,
  },
  {
    id: 'market',
    label: 'Market',
    blurb: 'Creations',
    to: '/market',
    icon: Store,
  },
]

export const identity = {
  name: 'RYAM',
  titles: 'Creator · Full-stack Developer · Dreamer',
  motto: 'To create is to dream, to dream is to live.',
  github: 'https://github.com',
} as const

export const currentFocus = {
  status: 'Online',
  mode: 'Focus Mode',
  title: 'Building WAIFu',
  summary: 'A multi-AI chat application with Tauri and Rust.',
} as const

export const nowPlaying = {
  title: 'Whispering Waters',
  artist: 'ASADI',
} as const
