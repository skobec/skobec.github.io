export type ContactKind =
  | 'telegram'
  | 'mail'
  | 'github'
  | 'linkedin'
  | 'habr'
  | 'bitbucket'
  | 'setka'

export interface ContactLink {
  kind: ContactKind
  label: string
  value: string
  href: string
}

export interface Metric {
  value: number
  prefix?: string
  suffix?: string
  label: string
  note: string
}

export interface SkillGroup {
  number: string
  title: string
  text: string
  tags: string[]
}

export interface ExperienceItem {
  company: string
  role: string
  period: string
  location: string
  summary?: string
  bullets: string[]
  tags: string[]
  current?: boolean
  early?: boolean
}

export interface CaseMetric {
  value: string
  label: string
}

export type CaseVisual = 'bank' | 'field' | 'city' | 'route'

export interface CaseItem {
  number: string
  tag: string
  title: string
  description: string
  metrics: CaseMetric[]
  tags: string[]
  visual: CaseVisual
}

export interface SiteContent {
  locale: 'ru' | 'en'
  meta: {
    title: string
    description: string
  }
  nav: {
    about: string
    impact: string
    skills: string
    experience: string
    cases: string
    contact: string
  }
  actions: {
    cv: string
    cvShort: string
    contact: string
    menu: string
    close: string
    theme: string
    backTop: string
    copy: string
    copied: string
    more: string
    less: string
    scroll: string
  }
  hero: {
    status: string
    eyebrow: string
    firstName: string
    lastName: string
    role: string
    lead: string
    note: string
    location: string
    primaryCta: string
    secondaryCta: string
    avatarAlt: string
    portraitAlt: string
    portraitBadge: string
    portraitCaption: string
  }
  metrics: Metric[]
  marquee: {
    title: string
    items: string[]
  }
  about: {
    label: string
    title: string
    statement: string
    statementAccent: string
    text: string[]
    quote: string
    values: { title: string; text: string }[]
    facts: { label: string; value: string }[]
  }
  impact: {
    label: string
    title: string
    lead: string
    items: Metric[]
  }
  skills: {
    label: string
    title: string
    lead: string
    groups: SkillGroup[]
  }
  experience: {
    label: string
    title: string
    lead: string
    currentLabel: string
    moreLabel: string
    lessLabel: string
    items: ExperienceItem[]
  }
  cases: {
    label: string
    title: string
    lead: string
    items: CaseItem[]
  }
  leadership: {
    label: string
    title: string
    lead: string
    quote: string
    signature: string
    items: { number: string; title: string; text: string }[]
  }
  education: {
    label: string
    title: string
    lead: string
    educationTitle: string
    certsTitle: string
    languagesTitle: string
    education: { degree: string; place: string; program: string; year: string }[]
    certs: { title: string; year: string }[]
    languages: { name: string; level: string; value: number }[]
  }
  contact: {
    label: string
    title: string
    lead: string
    availability: string
    email: string
    primaryCta: string
    secondaryCta: string
    note: string
    links: ContactLink[]
  }
  footer: {
    built: string
    note: string
    rights: string
  }
}
