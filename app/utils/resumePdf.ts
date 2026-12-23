import type { Content, TDocumentDefinitions } from 'pdfmake/interfaces'
import { selectedProjects, localize, localizeList } from '~/data/projects'
import {
  resumeContacts,
  resumeMeta,
  resumeProfile,
  resumeSkills,
} from '~/data/resume'

const ink = '#1c1428'
const muted = '#5c516e'
const gold = '#8a6d32'
const violet = '#5b3d8f'
const line = '#c9b896'
const paper = '#f0e6d2'

function heading(index: string, title: string): Content {
  return {
    margin: [0, 18, 0, 10],
    columns: [
      { text: index, width: 22, color: gold, fontSize: 9, characterSpacing: 1.2 },
      { text: title, style: 'sectionTitle', width: '*' },
    ],
  }
}

function projectBlock(locale: string, project: (typeof selectedProjects)[number]): Content {
  const stage = project.stage === 'production'
    ? (locale === 'ru' ? 'Продакшен' : 'Production')
    : (locale === 'ru' ? 'В разработке' : 'In development')

  const links: Content[] = [
    { text: stage.toUpperCase(), color: violet, fontSize: 8, characterSpacing: 1, margin: [0, 0, 0, 4] },
  ]

  if (project.url) {
    links.push({
      text: project.url.replace(/^https?:\/\//, ''),
      link: project.url,
      color: gold,
      fontSize: 8,
      decoration: 'underline',
    })
  }
  else if (project.workshopPath) {
    links.push({
      text: locale === 'ru' ? 'Личный проект' : 'Personal project',
      color: muted,
      fontSize: 8,
    })
  }

  return {
    unbreakable: true,
    margin: [0, 0, 0, 14],
    stack: [
      {
        columns: [
          {
            width: '*',
            stack: [
              { text: localize(project.category, locale).toUpperCase(), color: muted, fontSize: 8, characterSpacing: 1 },
              { text: project.name, style: 'projectName' },
            ],
          },
          { width: 120, stack: links, alignment: 'right' },
        ],
      },
      { text: localize(project.summary, locale), margin: [0, 6, 0, 6], fontSize: 10 },
      {
        text: [
          { text: locale === 'ru' ? 'Вклад:  ' : 'Contribution:  ', bold: true, color: ink },
          { text: localize(project.contribution, locale), color: muted },
        ],
        fontSize: 9,
        margin: [0, 0, 0, 6],
      },
      {
        ul: localizeList(project.highlights, locale).map(item => ({
          text: item,
          color: muted,
          fontSize: 9,
          margin: [0, 1, 0, 1],
        })),
        margin: [0, 0, 0, 8],
      },
      {
        text: project.stack.join('  ·  '),
        color: gold,
        fontSize: 8,
        characterSpacing: 0.3,
      },
      {
        canvas: [{ type: 'line', x1: 0, y1: 8, x2: 499, y2: 8, lineWidth: 0.6, lineColor: line }],
        margin: [0, 8, 0, 0],
      },
    ],
  }
}

export function buildResumeDocument(locale: string): TDocumentDefinitions {
  const isRu = locale === 'ru'
  const updated = new Intl.DateTimeFormat(isRu ? 'ru-RU' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(`${resumeMeta.updated}T00:00:00`))

  return {
    pageSize: 'A4',
    pageMargins: [48, 52, 48, 52],
    background: () => ({
      canvas: [{ type: 'rect', x: 0, y: 0, w: 595.28, h: 841.89, color: paper }],
    }),
    header: (currentPage) => currentPage === 1
      ? { text: '' }
      : {
          margin: [48, 22, 48, 0],
          columns: [
            { text: 'RYAM', color: gold, fontSize: 8, characterSpacing: 1.6 },
            { text: isRu ? 'РЕЗЮМЕ' : 'RÉSUMÉ', alignment: 'right', color: muted, fontSize: 8, characterSpacing: 1.4 },
          ],
        },
    footer: (currentPage, pageCount) => ({
      margin: [48, 0, 48, 24],
      columns: [
        { text: isRu ? 'RYAM — избранные работы' : 'RYAM — selected works', color: muted, fontSize: 8 },
        { text: `${currentPage} / ${pageCount}`, alignment: 'right', color: muted, fontSize: 8 },
      ],
    }),
    content: [
      { text: isRu ? 'RYAM  /  ПРОФИЛЬ' : 'RYAM  /  PROFILE FILE', color: muted, fontSize: 8, characterSpacing: 1.6 },
      {
        columns: [
          {
            width: '*',
            stack: [
              { text: localize(resumeProfile.role, locale).toUpperCase(), color: violet, fontSize: 9, characterSpacing: 1.3, margin: [0, 16, 0, 8] },
              { text: localize(resumeProfile.headline, locale), style: 'hero' },
              { text: localize(resumeProfile.headlineAccent, locale), style: 'heroAccent' },
              { text: localize(resumeProfile.intro, locale), color: muted, fontSize: 10, margin: [0, 10, 0, 0] },
            ],
          },
          {
            width: 150,
            stack: [
              { text: 'R.', style: 'mark' },
              { text: resumeProfile.name, color: ink, fontSize: 10, characterSpacing: 1.4, margin: [0, 6, 0, 0] },
              { text: localize(resumeProfile.caption, locale).toUpperCase(), color: muted, fontSize: 8, margin: [0, 2, 0, 10] },
              ...resumeContacts.map(contact => ({
                text: contact.label,
                link: contact.href,
                color: gold,
                fontSize: 8,
                margin: [0, 0, 0, 3] as [number, number, number, number],
              })),
            ],
          },
        ],
        columnGap: 24,
      },
      {
        margin: [0, 16, 0, 4],
        columns: [
          { text: [{ text: isRu ? 'ПРОФИЛЬ  ' : 'PROFILE  ', color: muted }, { text: '01', color: ink }], fontSize: 8 },
          { text: [{ text: isRu ? 'ФОКУС  ' : 'FOCUS  ', color: muted }, { text: localize(resumeProfile.focus, locale).toUpperCase(), color: ink }], fontSize: 8 },
          { text: [{ text: isRu ? 'ФОРМАТ  ' : 'FORMAT  ', color: muted }, { text: localize(resumeProfile.format, locale).toUpperCase(), color: ink }], fontSize: 8 },
        ],
      },
      { canvas: [{ type: 'line', x1: 0, y1: 6, x2: 499, y2: 6, lineWidth: 0.8, lineColor: ink }] },
      heading('01', isRu ? 'Избранные проекты' : 'Selected projects'),
      ...selectedProjects.map(project => projectBlock(locale, project)),
      heading('02', isRu ? 'Технический набор' : 'Technical toolkit'),
      {
        unbreakable: true,
        stack: resumeSkills.map(group => ({
          margin: [0, 0, 0, 8],
          stack: [
            { text: localize(group.name, locale), bold: true, fontSize: 10, color: ink },
            { text: localize(group.detail, locale), fontSize: 9, color: muted, margin: [0, 2, 0, 0] },
          ],
        })),
      },
      heading('03', isRu ? 'Подход' : 'Approach'),
      { text: localize(resumeProfile.approach, locale), color: muted, fontSize: 10 },
      {
        margin: [0, 22, 0, 0],
        text: `${isRu ? 'Обновлено' : 'Last updated'}: ${updated}`,
        color: muted,
        fontSize: 8,
      },
    ],
    defaultStyle: {
      font: 'Roboto',
      color: ink,
      lineHeight: 1.35,
    },
    styles: {
      hero: { fontSize: 26, bold: true, color: ink, margin: [0, 0, 0, 2] },
      heroAccent: { fontSize: 26, italics: true, color: violet, margin: [0, 0, 0, 0] },
      mark: { fontSize: 36, bold: true, color: violet },
      sectionTitle: { fontSize: 13, bold: true, color: ink },
      projectName: { fontSize: 16, bold: true, color: ink, margin: [0, 2, 0, 0] },
    },
    info: {
      title: isRu ? 'RYAM — резюме' : 'RYAM — résumé',
      author: 'RYAM',
      subject: localize(resumeProfile.role, locale),
    },
  }
}

export async function downloadResumePdf(locale: string) {
  const pdfMake = await import('pdfmake/build/pdfmake')
  const pdfFonts = await import('pdfmake/build/vfs_fonts')
  pdfMake.addVirtualFileSystem(pdfFonts.default ?? pdfFonts)

  const filename = locale === 'ru' ? resumeMeta.filename.ru : resumeMeta.filename.en
  await pdfMake.createPdf(buildResumeDocument(locale), { unbreakableOverflow: 'allowBreak' }).download(filename)
}
