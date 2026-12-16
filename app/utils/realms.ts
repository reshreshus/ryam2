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

export type RealmId =
  | 'character'
  | 'workshop'
  | 'knowledge'
  | 'chronicles'
  | 'gallery'
  | 'soundscape'
  | 'quests'
  | 'market'

export interface RealmLink {
  id: RealmId
  to: string
  icon: Component
}

export const realms: RealmLink[] = [
  { id: 'character', to: '/character', icon: UserRound },
  { id: 'workshop', to: '/workshop', icon: Hammer },
  { id: 'knowledge', to: '/knowledge', icon: Compass },
  { id: 'chronicles', to: '/chronicles', icon: ScrollText },
  { id: 'gallery', to: '/gallery', icon: Sparkles },
  { id: 'soundscape', to: '/soundscape', icon: Headphones },
  { id: 'quests', to: '/quests', icon: Swords },
  { id: 'market', to: '/market', icon: Store },
]

export const identity = {
  name: 'RYAM',
  github: 'https://github.com/reshreshus',
  telegram: 'https://t.me/OmRishiArt',
} as const

export const currentFocus = {
  to: '/workshop/waifu',
} as const

export const nowPlaying = {
  title: 'Whispering Waters',
  artist: 'ASADI',
} as const
