export type ProjectStage = 'production' | 'development'

export interface LocalizedList {
  en: string[]
  ru: string[]
}

export interface LocalizedText {
  en: string
  ru: string
}

export interface SelectedProject {
  id: 'swapy' | 'waifu'
  name: string
  stage: ProjectStage
  category: LocalizedText
  summary: LocalizedText
  contribution: LocalizedText
  highlights: LocalizedList
  stack: string[]
  url?: string
  workshopPath?: string
}

export const selectedProjects: SelectedProject[] = [
  {
    id: 'swapy',
    name: 'SWAPY',
    stage: 'production',
    category: {
      en: 'Fintech · Full-stack · Web & mobile',
      ru: 'Финтех · Full-stack · Веб и мобильные приложения',
    },
    summary: {
      en: 'A cross-border money-transfer platform built around a peer-to-peer marketplace and regional escrow operations.',
      ru: 'Платформа трансграничных денежных переводов на основе peer-to-peer площадки и региональных эскроу-операций.',
    },
    contribution: {
      en: 'Developed the product across the customer-facing web application, backend services, mobile delivery, integrations and internal operational tools.',
      ru: 'Разработал продукт целиком: клиентское веб-приложение, backend-сервисы, мобильную поставку, интеграции и внутренние операционные инструменты.',
    },
    highlights: {
      en: [
        'Implemented the transfer lifecycle: offer creation and matching, contract signing, payment evidence, escrow confirmation, payout, cancellation and refunds.',
        'Built identity verification, account management, authentication, role-based access and staff workflows.',
        'Implemented document generation and PDF conversion, regional object storage, and background processing.',
        'Integrated real-time updates, email and push notifications, payment services, FX data and support tooling.',
        'Delivered multilingual web and mobile applications with Capacitor.',
      ],
      ru: [
        'Реализовал жизненный цикл перевода: создание и сопоставление заявок, подписание договоров, подтверждение оплаты, эскроу, выплата, отмена и возвраты.',
        'Собрал верификацию личности, управление аккаунтом, аутентификацию, ролевой доступ и рабочие процессы сотрудников.',
        'Реализовал генерацию документов и конвертацию в PDF, региональное объектное хранилище и фоновую обработку.',
        'Подключил обновления в реальном времени, email- и push-уведомления, платёжные сервисы, курсы валют и инструменты поддержки.',
        'Выпустил мультиязычные веб- и мобильные приложения на Capacitor.',
      ],
    },
    stack: ['Nuxt 3', 'Vue 3', 'TypeScript', 'NestJS', 'MongoDB', 'Redis', 'BullMQ', 'Socket.IO', 'Capacitor', 'AWS S3'],
    url: 'https://swapy.one',
    workshopPath: '/workshop/swapy',
  },
  {
    id: 'waifu',
    name: 'WAIFu',
    stage: 'development',
    category: {
      en: 'Desktop · AI · Systems',
      ru: 'Десктоп · ИИ · Системы',
    },
    summary: {
      en: 'A multi-model AI chat application built with Tauri, Rust and Vue, with a local-first workspace and conversation model.',
      ru: 'Мультимодельный ИИ-чат на Tauri, Rust и Vue с local-first моделью рабочего пространства и диалогов.',
    },
    contribution: {
      en: 'Personal project focused on designing the application architecture and implementing the Rust backend alongside the Vue interface.',
      ru: 'Личный проект: проектирование архитектуры приложения и реализация Rust-бэкенда вместе с интерфейсом на Vue.',
    },
    highlights: {
      en: [
        'Building a desktop application with Tauri, Rust, Vue 3 and TypeScript.',
        'Designing filesystem-backed workspaces, folders, notes and conversation storage.',
        'Integrating AI providers through OpenRouter and implementing secure API-key storage.',
        'Exploring multimodal conversation data and extensible application architecture.',
      ],
      ru: [
        'Собираю десктопное приложение на Tauri, Rust, Vue 3 и TypeScript.',
        'Проектирую рабочие пространства, папки, заметки и хранение диалогов на файловой системе.',
        'Подключаю ИИ-провайдеров через OpenRouter и реализую безопасное хранение API-ключей.',
        'Исследую мультимодальные данные диалогов и расширяемую архитектуру приложения.',
      ],
    },
    stack: ['Rust', 'Tauri', 'Vue 3', 'TypeScript', 'Pinia', 'OpenRouter'],
    workshopPath: '/workshop/waifu',
  },
]

export function localize(text: LocalizedText, locale: string) {
  return locale === 'ru' ? text.ru : text.en
}

export function localizeList(list: LocalizedList, locale: string) {
  return locale === 'ru' ? list.ru : list.en
}
