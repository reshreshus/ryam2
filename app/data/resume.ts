import { identity } from '~/utils/realms'
import type { LocalizedText } from '~/data/projects'

export interface ResumeSkillGroup {
  id: string
  name: LocalizedText
  detail: LocalizedText
}

export interface ResumeContactLink {
  id: 'github' | 'telegram' | 'site'
  label: string
  href: string
}

export const resumeMeta = {
  updated: '2026-12-24',
  filename: {
    en: 'RYAM-resume.pdf',
    ru: 'RYAM-resume-ru.pdf',
  },
} as const

export const resumeProfile = {
  name: identity.name,
  role: {
    en: 'Full-stack software developer',
    ru: 'Full-stack разработчик',
  } satisfies LocalizedText,
  headline: {
    en: 'Building products.',
    ru: 'Собираю продукты.',
  } satisfies LocalizedText,
  headlineAccent: {
    en: 'Understanding systems.',
    ru: 'Понимаю системы.',
  } satisfies LocalizedText,
  intro: {
    en: 'I develop web, mobile and desktop applications, working across the product stack — from user interfaces and APIs to data, integrations and background systems.',
    ru: 'Разрабатываю веб-, мобильные и десктопные приложения и работаю по всему стеку продукта — от интерфейсов и API до данных, интеграций и фоновых систем.',
  } satisfies LocalizedText,
  caption: {
    en: 'Developer / maker',
    ru: 'Разработчик / мейкер',
  } satisfies LocalizedText,
  focus: {
    en: 'Full-stack development',
    ru: 'Full-stack разработка',
  } satisfies LocalizedText,
  format: {
    en: 'Selected works',
    ru: 'Избранные работы',
  } satisfies LocalizedText,
  approach: {
    en: 'I enjoy understanding how a product works as a whole: its user experience, domain logic, data flow and operational constraints. I value clear architecture, practical solutions and learning through building.',
    ru: 'Мне важно понимать, как продукт работает целиком: пользовательский опыт, предметная логика, потоки данных и операционные ограничения. Ценю ясную архитектуру, практичные решения и обучение через сборку.',
  } satisfies LocalizedText,
}

export const resumeSkills: ResumeSkillGroup[] = [
  {
    id: 'frontend',
    name: { en: 'Frontend', ru: 'Фронтенд' },
    detail: {
      en: 'Vue 3, Nuxt 3, TypeScript, JavaScript, Pinia, Tailwind CSS',
      ru: 'Vue 3, Nuxt 3, TypeScript, JavaScript, Pinia, Tailwind CSS',
    },
  },
  {
    id: 'backend',
    name: { en: 'Backend', ru: 'Бэкенд' },
    detail: {
      en: 'Node.js, NestJS, REST APIs, authentication, WebSockets',
      ru: 'Node.js, NestJS, REST API, аутентификация, WebSockets',
    },
  },
  {
    id: 'data',
    name: { en: 'Data & jobs', ru: 'Данные и задачи' },
    detail: {
      en: 'MongoDB, Mongoose, Redis, BullMQ',
      ru: 'MongoDB, Mongoose, Redis, BullMQ',
    },
  },
  {
    id: 'clients',
    name: { en: 'Mobile & desktop', ru: 'Мобильные и десктоп' },
    detail: {
      en: 'Capacitor, Tauri, Rust',
      ru: 'Capacitor, Tauri, Rust',
    },
  },
  {
    id: 'integrations',
    name: { en: 'Integrations', ru: 'Интеграции' },
    detail: {
      en: 'AWS S3, Firebase, Web Push, OAuth, payment services, CMS',
      ru: 'AWS S3, Firebase, Web Push, OAuth, платёжные сервисы, CMS',
    },
  },
]

export const resumeContacts: ResumeContactLink[] = [
  {
    id: 'github',
    label: 'GitHub / reshreshus',
    href: identity.github,
  },
  {
    id: 'telegram',
    label: 'Telegram / OmRishiArt',
    href: identity.telegram,
  },
]
