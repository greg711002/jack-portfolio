// Контент-слой: читает данные из content/*.json (редактируются через Decap CMS в /admin).
// Если файлы отсутствуют (dev без контента) — используем дефолты, чтобы сайт не падал.

export interface ProjectItem {
  number: string
  category: string
  title: string
  col1_1: string
  col1_2: string
  col2: string
}

export interface ServiceItem {
  number: string
  title: string
  desc: string
}

interface ContentJson {
  [key: string]: unknown
}

const defaults: {
  projects: ProjectItem[]
  services: ServiceItem[]
  about: { text: string }
  hero: { headline: string; tagline: string }
} = {
  projects: [
    {
      number: '01',
      category: 'Client',
      title: 'Nextlevel Studio',
      col1_1: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
      col1_2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
      col2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
    },
    {
      number: '02',
      category: 'Personal',
      title: 'Aura Brand Identity',
      col1_1: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
      col1_2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
      col2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
    },
    {
      number: '03',
      category: 'Client',
      title: 'Solaris Digital',
      col1_1: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
      col1_2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85',
      col2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85',
    },
  ],
  services: [
    { number: '01', title: '3D Modeling', desc: 'Creation of detailed objects, characters, or environments tailored to specific client needs, ideal for games, products, and visualizations.' },
    { number: '02', title: 'Rendering', desc: 'High-quality, photorealistic renders that showcase designs with custom lighting, textures, and materials to bring concepts to life.' },
    { number: '03', title: 'Motion Design', desc: 'Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences.' },
    { number: '04', title: 'Branding', desc: 'Crafting cohesive visual identities \u2014 from logos to full brand systems \u2014 that communicate a clear and memorable presence.' },
    { number: '05', title: 'Web Design', desc: 'Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience.' },
  ],
  about: {
    text: "With more than five years of experience in design, i focus on branding, web design, and user experience, i truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together!",
  },
  hero: {
    headline: "Hi, i'm jack",
    tagline: 'a 3d creator driven by crafting striking and unforgettable projects',
  },
}

// Vite eager-собирает все JSON в content/** во время сборки.
const modules: Record<string, unknown> = import.meta.glob('../content/**/*.json', {
  eager: true,
  import: 'default',
})

const loaded: ContentJson[] = Object.values(modules).filter(
  (v): v is ContentJson => !!v && typeof v === 'object',
)

function hasKeys(...keys: string[]): (d: ContentJson) => boolean {
  return (d) => keys.every((k) => Object.prototype.hasOwnProperty.call(d, k))
}

const asProjects = (d: ContentJson): ProjectItem => ({
  number: String(d.number ?? ''),
  category: String(d.category ?? ''),
  title: String(d.title ?? ''),
  col1_1: String(d.col1_1 ?? ''),
  col1_2: String(d.col1_2 ?? ''),
  col2: String(d.col2 ?? ''),
})

const asService = (d: ContentJson): ServiceItem => ({
  number: String(d.number ?? ''),
  title: String(d.title ?? ''),
  desc: String(d.desc ?? ''),
})

const byNumber = (a: { number: string }, b: { number: string }) =>
  a.number.localeCompare(b.number, undefined, { numeric: true })

export const projects: ProjectItem[] =
  loaded.filter(hasKeys('col1_1', 'col2')).map(asProjects).sort(byNumber).length > 0
    ? loaded.filter(hasKeys('col1_1', 'col2')).map(asProjects).sort(byNumber)
    : defaults.projects

export const services: ServiceItem[] =
  loaded.filter(hasKeys('desc')).map(asService).sort(byNumber).length > 0
    ? loaded.filter(hasKeys('desc')).map(asService).sort(byNumber)
    : defaults.services

export const aboutText: string =
  loaded.find(hasKeys('text'))?.text?.toString() ?? defaults.about.text

export const heroHeadline: string =
  loaded.find(hasKeys('headline'))?.headline?.toString() ?? defaults.hero.headline

export const heroTagline: string =
  loaded.find(hasKeys('headline'))?.tagline?.toString() ?? defaults.hero.tagline