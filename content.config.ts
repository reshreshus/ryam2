import { defineCollection, defineContentConfig, z } from '@nuxt/content'

// Cross-realm relations use the Markdown file basename (e.g. "waifu"), not the
// full Content stem. The same item can surface in several realms without copying.
const slugs = z.array(z.string()).default([])

export default defineContentConfig({
  collections: {
    projects: defineCollection({
      type: 'page',
      source: { include: 'projects/*.md', prefix: '/workshop' },
      schema: z.object({
        status: z.enum(['active', 'completed', 'paused', 'archived']),
        featured: z.boolean().default(false),
        started: z.string().optional(),
        tagline: z.string(),
        stack: z.array(z.string()).default([]),
        repo: z.string().url().optional(),
        demo: z.string().url().optional(),
        cover: z.string().optional(),
        knowledge: slugs,
        articles: slugs,
        quests: slugs,
      }),
    }),

    articles: defineCollection({
      type: 'page',
      source: { include: 'articles/*.md', prefix: '/chronicles' },
      schema: z.object({
        date: z.string(),
        category: z.enum([
          'dev-log',
          'tutorial',
          'discovery',
          'philosophy',
          'reflection',
          'creative',
        ]),
        tags: z.array(z.string()).default([]),
        projects: slugs,
        knowledge: slugs,
        draft: z.boolean().default(false),
      }),
    }),
  },
})
