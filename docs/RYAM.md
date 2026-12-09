# RYAM — Complete Project Context & Development Brief

## 1. Project Overview

**Project name:** RYAM  
**Type:** Personal digital world / interactive portfolio / knowledge garden / creative platform  
**Owner and creator:** RYAM  
**Current stage:** Initial development — fresh Nuxt 4 project successfully created and running.

RYAM is intended to be a living digital representation of its creator: a personal website that combines a programmer's portfolio, interactive RPG-inspired character profile, personal knowledge management system, blog, creative gallery, music space, marketplace, and personal progress tracker.

This should NOT feel like a conventional developer portfolio with a blog attached.

The central concept is a **personal digital realm** — an evolving world that represents the creator's identity, skills, projects, knowledge, interests, creative output, and personal development.

The website should be visually memorable, atmospheric, functional, and technically well-engineered.

It should grow alongside its creator and become a place he genuinely enjoys visiting and maintaining.

---

# 2. Creator Background

The creator:

- Is a full-stack web developer.
- Primarily works with Vue.js and Nuxt.
- Uses TypeScript extensively.
- Uses Arch Linux as their primary operating system.
- Is interested in Linux, open-source software, and system customization.
- Uses Neovim as their editor.
- Is learning Rust and building a Tauri application called WAIFu.
- Is interested in AI, software architecture, philosophy, psychology, music, art, nature, tarot, mysticism, and personal development.
- Enjoys psychedelic, ambient, and experimental electronic music.
- Values creativity, exploration, independence, knowledge, and continuous learning.

The website should reflect both the professional programmer and the broader creative individual.

## Creator identity

**RYAM**

Possible subtitle:

Creator · Full-stack Developer · Dreamer

Additional identity:

Creator · Architect · Dreamer

The creator should be represented as an RPG-style character, with an illustrated character portrait based on separately supplied photographic references.

---

# 3. Visual Identity & Art Direction

This is one of the most important parts of the project.

The website should combine three visual directions:

1. Fantasy RPG character interface.
2. Futuristic Linux / cyber-occult interface.
3. Handcrafted paper, parchment, and sketch aesthetics.

### Color palette

Primary colors:

- Deep midnight purple.
- Dark indigo.
- Violet.
- Muted lavender.
- Warm parchment cream.
- Antique gold.
- Subtle peach and pink highlights.

Avoid overly saturated neon colors.

### Materials and textures

- Aged paper.
- Torn parchment edges.
- Subtle paper grain.
- Watercolor illustrations.
- Hand-drawn ornamental borders.
- Celestial diagrams.
- Geometric mandalas.
- Fine golden lines.
- Constellations and glowing particles.

### Atmosphere

The overall atmosphere should feel:

- Mystical.
- Dreamlike.
- Intelligent.
- Creative.
- Slightly psychedelic.
- Calm rather than chaotic.
- Futuristic without becoming generic sci-fi.
- Organic rather than sterile.

### Typography

Use an intentional combination of:

- Elegant serif typography for titles and editorial elements.
- Modern sans-serif typography for interface elements.
- Monospace typography for technical information, code, terminal elements, and system indicators.

### Interface philosophy

The website should resemble an RPG interface, but must remain a usable modern website.

Do not sacrifice accessibility or navigation for visual effects.

Avoid making every element look like a game button. Use the fantasy aesthetic selectively.

Animations should be subtle and meaningful:

- Gentle glowing effects.
- Slow celestial movement.
- Hover transitions.
- Subtle parallax.
- Animated graph connections.
- Atmospheric background elements.

Performance is important. Avoid unnecessary heavy animations and excessive JavaScript.

---

# 4. Core Website Concept

The website is organized into several interconnected realms.

## A. Character

The central representation of RYAM.

This is effectively an interactive résumé and personal profile.

Possible content:

- Character portrait.
- Name and subtitle.
- Professional identity.
- Biography.
- Skills and technologies.
- Experience.
- Projects.
- Achievements.
- Interests.
- Current status.
- Downloadable CV.

### RPG-inspired attributes

Possible attributes:

| Attribute | Meaning |
|---|---|
| Intelligence | Knowledge and problem-solving |
| Creativity | Art, music, and experimentation |
| Craftsmanship | Programming and engineering |
| Wisdom | Accumulated experience and lessons |
| Discipline | Habits and consistency |
| Exploration | New technologies and experiences |

Avoid meaningless statistics. The attributes should represent actual qualities and accomplishments.

The professional résumé must remain easy to access for employers and clients.

## B. Workshop

The programming and project development realm.

Showcase:

- Software projects.
- Open-source contributions.
- Experiments.
- Developer tools.
- Technical achievements.
- Technologies used.
- Architecture decisions.
- Screenshots and demonstrations.
- GitHub repositories.

Each project should have its own detailed page.

Projects should connect to relevant knowledge nodes, articles, skills, and quests.

An important existing project is **WAIFu**, a multi-AI chat application built with Tauri, Rust, Vue 3, TypeScript, Pinia, and OpenRouter.

## C. Knowledge Garden

One of the most important features of RYAM.

A personal knowledge management system presented as an interactive network of ideas.

The concept combines two complementary interfaces:

- Hierarchical tree for organization.
- Interactive graph for exploration.

Potential top-level branches:

- Programming
- Computer Science
- Linux
- AI
- Philosophy
- Psychology
- Art
- Music
- Nature
- Spirituality
- Personal Development

Each knowledge node can represent:

- A concept.
- A skill.
- A tutorial.
- A personal observation.
- A piece of wisdom.
- A book note.
- An article.
- A project.
- A connection between ideas.

Example:

Programming
- Computer Science
  - Data Structures
  - Algorithms
  - Operating Systems
- Web Development
  - Vue
  - Nuxt
  - TypeScript
  - Rust
  - Tauri
- Architecture
  - Backend
  - Databases
  - Distributed Systems

### Important functionality

Nodes should be interconnected.

For example, a Rust ownership article can connect to:

- Rust.
- Memory Management.
- WAIFu.
- Systems Programming.
- Borrowing.
- Personal learning notes.

A knowledge node should be able to contain content and references to other nodes.

The graph should provide meaningful exploration rather than being purely decorative.

## D. Chronicles

The blog and personal writing space.

Content categories:

- Development logs.
- Tutorials.
- Technical discoveries.
- Philosophy.
- Personal reflections.
- Creative experiments.
- Lessons learned.

Articles should support:

- Markdown.
- Code blocks and syntax highlighting.
- Images.
- Tags.
- Categories.
- Related articles.
- References to knowledge nodes.
- References to projects.

Articles should be interconnected with the Knowledge Garden.

The blog should feel like a collection of chronicles rather than a generic chronological feed.

## E. Gallery

A creative space for:

- Digital artwork.
- Illustrations.
- Photography.
- Visual experiments.
- Generative art.
- Collections.

Collections should have their own visual presentation.

## F. Soundscape

A personal music space.

Potential functionality:

- Featured music.
- Currently listening.
- Personal playlists.
- Favorite discoveries.
- Compositions.
- Music releases.
- Short descriptions and reflections about music.

It should feel like a carefully curated music library, not simply an embedded playlist.

## G. Quest Log

A personal goal and achievement management system.

Three main categories:

**Main quests**
- Major life objectives.
- Significant projects.
- Long-term learning goals.

**Side quests**
- Smaller experiments.
- Creative activities.
- Books to read.
- Technologies to explore.

**Completed quests**
- Achievements.
- Milestones.
- Finished projects.
- Important personal accomplishments.

A quest should optionally link to evidence:

Quest → Completed implementation → Project → GitHub repository → Technical article.

Avoid meaningless XP systems. Achievements should represent real progress.

## H. Marketplace

A future marketplace for:

- Software.
- Developer utilities.
- Digital products.
- Wallpapers.
- Artwork.
- Music releases.
- Themes and configurations.
- Templates.
- Developer services.
- Knowledge resources.

It should look like a merchant's corner inside the personal world, not a generic e-commerce template.

This is a later development phase.

## I. Current Status

A dynamic widget showing what RYAM is currently doing.

Potential fields:

- Online / offline.
- Current activity.
- Current project.
- Current learning focus.
- Currently listening to.
- Recent achievements.
- Current interests or explorations.

Example:

Status: Online · Focus Mode

Currently building: WAIFu

Exploring:
- Rust filesystem architecture.
- AI interfaces.
- Local-first applications.

This should eventually be editable through a private administration interface.

Potential future integrations:
- GitHub activity.
- Music integrations.
- Automatic project status.

## J. Daily Quote

A small daily inspiration widget.

Could contain:
- Philosophy.
- Personal wisdom.
- Literary quotes.
- Original thoughts.
- Quotes related to current knowledge topics.

It should be visually integrated into the overall interface.

---

# 5. Homepage Structure

The homepage is the entrance to the personal realm.

It should provide a quick overview of the entire world.

Suggested layout:

### Header

- RYAM logo.
- Home.
- Character.
- Workshop.
- Knowledge.
- Chronicles.
- Gallery.
- Soundscape.
- Quests.
- Market.
- Theme controls.
- GitHub link.

### Hero section

- Character portrait.
- RYAM identity.
- Creator / Full-stack Developer / Dreamer.
- Short personal statement.
- Explore my work.
- Download CV.

### Current status

A prominent widget showing the current activity and project.

### Tree of Knowledge

An interactive visual preview of the knowledge network.

### Recent Chronicles

Latest blog posts.

### Quest Log

Active goals and completion progress.

### Skills & Technologies

A compact overview of the technology stack.

### Daily Quote

An inspirational thought.

### Now Playing

A small music player or featured track.

The homepage should feel like a character dashboard, but also work as a clear landing page for professional visitors.

---

# 6. Content Relationships — The Most Important Architectural Principle

The different realms should not be isolated systems.

Everything should be interconnected.

For example:

A project can have:
- Related knowledge nodes.
- Related articles.
- Technologies used.
- Associated quests.
- Screenshots and artwork.

An article can reference:
- A project.
- Other articles.
- Knowledge nodes.
- Skills.

A completed quest can become an achievement on the character profile.

A knowledge node can reference:
- Articles.
- Projects.
- Other nodes.
- External resources.

This creates a coherent personal information network.

The same content can appear in different contexts without duplicating it.

Example:

A visitor discovers WAIFu in Workshop.

They explore its Rust knowledge tags.

They discover an article about Rust ownership.

That article links to other concepts in the Knowledge Garden.

The visitor can explore the knowledge network from there.

**The underlying content model should support this from the beginning.**

---

# 7. Technical Stack

## Current choices

| Layer | Technology |
|---|---|
| Framework | Nuxt 4 |
| Frontend | Vue 3 |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Content | Markdown / Nuxt Content |
| Graph visualization | Vue Flow or D3 |
| Icons | Lucide |
| Animation | Motion for Vue |
| Deployment | Self-hosted Linux VPS |

## Proposed future infrastructure

- PostgreSQL when dynamic data requires it.
- Server-side API through Nuxt/Nitro.
- Private administration interface.
- Authentication.
- GitHub integration.
- Media storage.
- Backups.
- Monitoring.

These are architectural proposals, not implemented features.

Do not introduce a database, authentication system, or complex backend prematurely.

Start with filesystem-based content and structured metadata.

Use version control to manage content.

---

# 8. Suggested Project Structure

Nuxt 4 application structure:

```text
ryam/
├── app/
│   ├── assets/
│   │   ├── css/
│   │   ├── images/
│   │   └── fonts/
│   │
│   ├── components/
│   │   ├── layout/
│   │   ├── home/
│   │   ├── character/
│   │   ├── workshop/
│   │   ├── knowledge/
│   │   ├── chronicles/
│   │   ├── gallery/
│   │   ├── soundscape/
│   │   ├── quests/
│   │   ├── market/
│   │   └── shared/
│   │
│   ├── composables/
│   ├── layouts/
│   ├── pages/
│   ├── stores/
│   ├── types/
│   ├── utils/
│   └── app.vue
│
├── content/
│   ├── articles/
│   ├── knowledge/
│   ├── projects/
│   └── quests/
│
├── public/
│   ├── images/
│   └── fonts/
│
├── server/
│   └── api/
│
├── shared/
│
├── nuxt.config.ts
├── package.json
└── tsconfig.json
```

This is a proposed structure. Introduce directories as they become necessary rather than creating everything immediately.

---

# 9. Development Roadmap

## Phase I — The Realm (MVP)

Priority: Build a coherent and visually polished foundation.

- Nuxt application.
- Global design system.
- Header and navigation.
- Global layout.
- Homepage.
- Character / About page.
- Professional résumé.
- Workshop / Projects.
- Skills and technologies.
- Current status widget.
- Blog with Markdown.
- Basic Knowledge Garden.
- Daily quote.
- Responsive layout.

## Phase II — The Chronicles

- Complete blog system.
- Article categories and tags.
- Knowledge nodes.
- Knowledge node pages.
- Related articles.
- Search.
- Cross-references.
- Daily quote improvements.

## Phase III — The Living World

- Interactive knowledge graph.
- Tree navigation.
- Quest management.
- Achievements.
- Progress tracking.
- GitHub integration.
- More advanced status widgets.

## Phase IV — The Creative Realm

- Art gallery.
- Music library.
- Music player.
- Playlists.
- Creative collections.
- Marketplace.

## Phase V — The Architect's Console

Private administration interface:

- Manage articles.
- Manage knowledge nodes.
- Manage projects.
- Manage quests.
- Update status.
- Manage artwork and music.
- Edit relationships between content.
- Analytics.
- Publishing workflow.

## Phase VI — Deployment and Operations

- Self-hosted VPS.
- Production build.
- Reverse proxy.
- HTTPS.
- Domain configuration.
- Automated deployments.
- Backups.
- Monitoring.

---

# 10. Current Development Environment & Progress

The project is brand new.

**Environment:**
- Operating system: Arch Linux.
- Runtime: Node.js 24.15.
- Package manager: Yarn.
- Editor: Neovim.
- Framework: Nuxt 4.
- Hosting preference: Self-hosted VPS.

**Completed:**
- Fresh Nuxt 4 project created.
- Default Nuxt development server starts successfully.
- Initial application is running.

**Not yet completed:**
- Tailwind installation.
- Design system.
- Custom fonts.
- Global layout.
- Navigation.
- Homepage.
- Content architecture.
- Any feature implementation.

Important: Use Yarn, not pnpm. The project was initialized with Yarn.

---

# 11. Immediate Next Steps

We are currently at the beginning of Phase I.

The next tasks should be:

### Step 1 — Verify the project structure

Inspect the generated Nuxt 4 project and understand its existing configuration.

Do not overwrite generated configuration without inspecting it.

### Step 2 — Install Tailwind CSS v4

Use the appropriate Nuxt/Vite integration.

Configure Tailwind according to its current recommended setup.

### Step 3 — Establish the design system

Define:

- Color tokens.
- Typography.
- Backgrounds.
- Borders.
- Paper textures.
- Glow effects.
- Spacing.
- Radii.
- Shadows.
- Reusable visual patterns.

### Step 4 — Build the global layout

Implement:

- Main background.
- Header.
- Navigation.
- Responsive sidebar/navigation.
- Content container.
- Footer.

### Step 5 — Build the homepage

Start with the major sections:

- Hero / Character introduction.
- Current status.
- Knowledge preview.
- Recent Chronicles.
- Quest Log.
- Skills.
- Daily Quote.
- Now Playing.

The first objective is a coherent, responsive homepage, not the entire website.

---

# 12. Development Methodology & Instructions for AI Coding Agents

The creator wants to understand and participate in implementation.

Do not treat this project as an instruction to generate the entire application automatically.

### General principles

1. Think architecturally before implementing.
2. Keep the application modular.
3. Avoid unnecessary dependencies.
4. Avoid premature abstraction.
5. Prioritize maintainability.
6. Use TypeScript properly.
7. Follow Nuxt 4 conventions.
8. Keep accessibility in mind.
9. Make the website responsive.
10. Maintain visual consistency across all pages.
11. Avoid unnecessary backend complexity.
12. Explain significant architectural decisions.

### When helping with implementation

- Prefer incremental steps.
- Explain why a particular solution is appropriate.
- Give manageable implementation tasks.
- Review code and provide feedback.
- Explain alternatives and their trade-offs.
- Don't blindly replace entire files.
- Don't generate huge amounts of code without discussing architecture.
- Avoid introducing functionality that hasn't been agreed upon.

The creator is an experienced Vue/Nuxt developer, so avoid explaining basic Vue concepts unnecessarily.

Focus on:
- Architecture.
- Data modeling.
- Content relationships.
- Rendering strategies.
- Performance.
- Design systems.
- Graph structures.
- Maintainability.
- Deployment.

### Shell instructions

Use Yarn for package management.

Use Neovim (`nvim`) for editing files. Never suggest nano.

Assume Arch Linux when providing system-level instructions.

### Collaboration

The AI agent should act as a technical collaborator and architect, not simply a code generator.

Help the creator turn an evolving vision into concrete requirements.

When there are multiple viable approaches, explain the trade-offs and recommend one.

Don't make major architectural decisions silently.

---

# 13. Important Product Philosophy

RYAM is not just a website.

It should represent the evolution of its creator.

- Projects demonstrate what he can build.
- Knowledge demonstrates what he understands.
- Chronicles demonstrate how he thinks.
- Artwork demonstrates his visual creativity.
- Music demonstrates his artistic interests.
- Quests demonstrate his ambitions and progress.
- Character demonstrates his identity.

The website should bring these things together into one coherent, interconnected experience.

**The central principle: Everything you create contributes to your personal world.**

The final product should feel like entering a living digital realm rather than visiting a conventional portfolio.

---

# 14. Visual References

The creator will provide visual references separately.

The images include:

1. An original hand-drawn concept showing a central AI/character surrounded by personal interests and goals.
2. A futuristic Linux desktop interpretation of that concept.
3. A RYAM character portrait card inspired by a tarot card.
4. A close-up of the RYAM portrait card.
5. An RPG-style character selection screen featuring RYAM.
6. A proposed mystical portfolio homepage/dashboard.

Use these images as visual direction and inspiration.

Do not reproduce every detail literally. Maintain the overall aesthetic and identity while designing a functional, coherent, modern website.

---

# Final Direction

We are building:

**RYAM — A Personal Digital Realm**

A hybrid of:
- Interactive RPG character interface.
- Full-stack developer portfolio.
- Personal knowledge garden.
- Creative gallery.
- Music library.
- Blog and chronicles.
- Quest and achievement system.
- Digital marketplace.

The first goal is to establish a beautiful and maintainable foundation using Nuxt 4, Vue 3, TypeScript, and Tailwind CSS.

Start with the design system and global layout.

Build incrementally.

Make it beautiful, make it functional, and make it something worth evolving for years.