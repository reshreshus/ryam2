<script setup lang="ts">
const projects = [
  {
    name: 'SWAPY',
    category: 'FINTECH · FULL-STACK · WEB & MOBILE',
    status: 'Production',
    url: 'https://swapy.one',
    summary: 'A cross-border money-transfer platform built around a peer-to-peer marketplace and regional escrow operations.',
    contribution: 'Developed the product across the customer-facing web application, backend services, mobile delivery, integrations and internal operational tools.',
    highlights: [
      'Implemented the transfer lifecycle: offer creation and matching, contract signing, payment evidence, escrow confirmation, payout, cancellation and refunds.',
      'Built identity verification, account management, authentication, role-based access and staff workflows.',
      'Implemented document generation and PDF conversion, regional object storage, and background processing.',
      'Integrated real-time updates, email and push notifications, payment services, FX data and support tooling.',
      'Delivered multilingual web and mobile applications with Capacitor.'
    ],
    stack: ['Nuxt 3', 'Vue 3', 'TypeScript', 'NestJS', 'MongoDB', 'Redis', 'BullMQ', 'Socket.IO', 'Capacitor', 'AWS S3']
  },
  {
    name: 'WAIFu',
    category: 'DESKTOP · AI · SYSTEMS',
    status: 'In development',
    url: '',
    summary: 'A multi-model AI chat application built with Tauri, Rust and Vue, with a local-first workspace and conversation model.',
    contribution: 'Personal project focused on designing the application architecture and implementing the Rust backend alongside the Vue interface.',
    highlights: [
      'Building a desktop application with Tauri, Rust, Vue 3 and TypeScript.',
      'Designing filesystem-backed workspaces, folders, notes and conversation storage.',
      'Integrating AI providers through OpenRouter and implementing secure API-key storage.',
      'Exploring multimodal conversation data and extensible application architecture.'
    ],
    stack: ['Rust', 'Tauri', 'Vue 3', 'TypeScript', 'Pinia', 'OpenRouter']
  }
]
const skills = [
  ['Frontend', 'Vue 3, Nuxt 3, TypeScript, JavaScript, Pinia, Tailwind CSS'],
  ['Backend', 'Node.js, NestJS, REST APIs, authentication, WebSockets'],
  ['Data & jobs', 'MongoDB, Mongoose, Redis, BullMQ'],
  ['Mobile & desktop', 'Capacitor, Tauri, Rust'],
  ['Integrations', 'AWS S3, Firebase, Web Push, OAuth, payment services, CMS']
]
</script>

<template>
  <main class="ryam-resume">
    <header class="hero">
      <div class="eyebrow"><span class="status-dot" /> RYAM / PROFILE FILE</div>
      <div class="hero-grid">
        <div>
          <p class="kicker">FULL-STACK SOFTWARE DEVELOPER</p>
          <h1>Building products.<br><em>Understanding systems.</em></h1>
          <p class="intro">
            I develop web, mobile and desktop applications, working across the product
            stack — from user interfaces and APIs to data, integrations and background systems.
          </p>
        </div>
        <aside class="identity">
          <div class="identity-mark">R.</div>
          <div class="identity-caption">RYAM<br><span>DEVELOPER / MAKER</span></div>
          <div class="identity-line"></div>
          <div class="contact">
            <!-- Replace these placeholders before publishing -->
            <a href="mailto:YOUR_EMAIL">YOUR_EMAIL</a>
            <a href="https://YOUR_DOMAIN">YOUR_DOMAIN</a>
            <a href="https://github.com/YOUR_USERNAME">GITHUB / YOUR_USERNAME</a>
          </div>
        </aside>
      </div>
      <div class="meta-strip">
        <span>PROFILE <b>01</b></span>
        <span>FOCUS <b>FULL-STACK DEVELOPMENT</b></span>
        <span>FORMAT <b>SELECTED WORKS</b></span>
      </div>
    </header>

    <section class="section">
      <div class="section-heading"><span>01</span><h2>Selected projects</h2><i /></div>
      <article v-for="project in projects" :key="project.name" class="project">
        <div class="project-top">
          <div><p class="project-category">{{ project.category }}</p><h3>{{ project.name }}</h3></div>
          <div class="project-links">
            <span class="project-status">{{ project.status }}</span>
            <a v-if="project.url" :href="project.url" target="_blank" rel="noreferrer">OPEN PROJECT ↗</a>
          </div>
        </div>
        <p class="project-summary">{{ project.summary }}</p>
        <p class="contribution"><b>Contribution</b> {{ project.contribution }}</p>
        <ul><li v-for="item in project.highlights" :key="item">{{ item }}</li></ul>
        <div class="stack"><span v-for="tech in project.stack" :key="tech">{{ tech }}</span></div>
      </article>
    </section>

    <section class="section skills-section">
      <div class="section-heading"><span>02</span><h2>Technical toolkit</h2><i /></div>
      <div class="skill-grid">
        <div v-for="[name, detail] in skills" :key="name" class="skill">
          <h3>{{ name }}</h3><p>{{ detail }}</p>
        </div>
      </div>
    </section>

    <section class="section approach">
      <div class="section-heading"><span>03</span><h2>Approach</h2><i /></div>
      <p>
        I enjoy understanding how a product works as a whole: its user experience,
        domain logic, data flow and operational constraints. I value clear architecture,
        practical solutions and learning through building.
      </p>
    </section>

    <footer><span>RYAM — SELECTED WORKS</span><span>LAST UPDATED: <b>ADD DATE</b></span></footer>
  </main>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap');
.ryam-resume{--paper:#f0efe9;--ink:#20221f;--muted:#777970;--line:#c9c9bf;--accent:#7658a6;max-width:1050px;margin:0 auto;padding:clamp(24px,5vw,68px);background:var(--paper);color:var(--ink);font-family:'DM Sans',sans-serif;line-height:1.55}
.hero{border-bottom:1px solid var(--ink);padding-bottom:22px}.eyebrow,.kicker,.meta-strip,.project-category,.project-status,.project-links a,.section-heading>span,footer,.identity-caption span{font:500 10px 'DM Mono',monospace;letter-spacing:.11em}.eyebrow{display:flex;align-items:center;gap:9px;color:var(--muted)}.status-dot{width:7px;height:7px;background:var(--accent);border-radius:50%;box-shadow:0 0 0 4px #7658a61c}.hero-grid{display:grid;grid-template-columns:1fr 220px;gap:40px;align-items:end;padding:54px 0 42px}.kicker{color:var(--accent);margin:0 0 16px}h1,h2,h3,p{margin-top:0}h1{font:600 clamp(38px,6vw,68px)/1.02 'Space Grotesk',sans-serif;letter-spacing:-.055em;margin-bottom:22px}h1 em{font-weight:400;color:var(--accent)}.intro{max-width:570px;color:#565950;font-size:15px}.identity{border-left:1px solid var(--line);padding-left:22px}.identity-mark{font:600 76px/.9 'Space Grotesk';color:var(--accent);letter-spacing:-.1em}.identity-caption{font:600 12px 'DM Mono';letter-spacing:.08em;margin-top:12px}.identity-caption span{color:var(--muted);font-size:9px}.identity-line{height:1px;background:var(--line);margin:18px 0}.contact{display:grid;gap:7px}.contact a{font:10px 'DM Mono';color:var(--muted);text-decoration:none}.contact a:hover,.project-links a:hover{color:var(--accent)}.meta-strip{display:flex;gap:28px;flex-wrap:wrap;color:var(--muted)}.meta-strip b{color:var(--ink);font-weight:500;margin-left:7px}.section{padding:36px 0 12px}.section-heading{display:flex;align-items:center;gap:13px;margin-bottom:24px}.section-heading>span{color:var(--accent)}.section-heading h2{font:600 19px 'Space Grotesk';margin:0;white-space:nowrap}.section-heading i{height:1px;background:var(--line);flex:1}.project{padding:0 0 30px;margin-bottom:28px;border-bottom:1px solid var(--line)}.project:last-child{border:0}.project-top{display:flex;justify-content:space-between;align-items:flex-start;gap:20px}.project-category{font-size:9px;color:var(--muted);margin-bottom:5px}.project h3{font:600 30px 'Space Grotesk';letter-spacing:-.04em;margin-bottom:8px}.project-links{display:grid;justify-items:end;gap:8px}.project-status{color:var(--accent);border:1px solid #7658a655;padding:4px 8px;font-size:9px}.project-links a{font-size:9px;color:var(--ink);text-decoration:none}.project-summary{font-size:15px;max-width:760px}.contribution{font-size:12px;color:#5d6057}.contribution b{color:var(--ink);margin-right:5px}.project ul{padding-left:17px;margin:12px 0 17px;max-width:820px}.project li{font-size:12px;color:#50534b;margin:5px 0;padding-left:4px}.project li::marker{color:var(--accent)}.stack{display:flex;flex-wrap:wrap;gap:6px}.stack span{font:9px 'DM Mono';padding:5px 8px;border:1px solid var(--line);color:#53564d}.skill-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 28px}.skill{padding:14px 0;border-top:1px solid var(--line)}.skill h3{font:600 13px 'Space Grotesk';margin-bottom:5px}.skill p,.approach>p{font-size:12px;color:#5d6057;margin-bottom:0}.approach{max-width:760px;padding-bottom:38px}footer{border-top:1px solid var(--ink);padding-top:13px;display:flex;justify-content:space-between;gap:15px;color:var(--muted);font-size:9px}footer b{color:var(--ink);font-weight:500}
@media(max-width:650px){.hero-grid{grid-template-columns:1fr;gap:28px;padding:38px 0 30px}.identity{border-left:0;border-top:1px solid var(--line);padding:18px 0 0}.identity-mark{font-size:55px}.project-top{display:block}.project-links{display:flex;justify-content:flex-start;align-items:center;margin:10px 0}.skill-grid{grid-template-columns:1fr}.meta-strip{gap:10px 18px}footer{flex-direction:column}}
@media print{.ryam-resume{max-width:none;padding:14mm;background:#f0efe9;-webkit-print-color-adjust:exact;print-color-adjust:exact}.project{break-inside:avoid}.section{padding-top:24px}a{color:inherit}}
</style>
