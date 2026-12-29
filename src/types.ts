export type PageKey =
  | 'home'
  | 'interview'
  | 'onsite'
  | 'online'
  | 'qa'
  | 'scenarios'
  | 'scenario'
  | 'assistant'
  | 'deliverables'
  | 'interfaces'
  | 'course-carousel'
  | 'faq'

export interface NavLink {
  label: string
  href: string
}

export interface AiRole {
  id: string
  code: string
  name: string
  shortName: string
  enTag: string
  capability: string
  description: string
  focus: string
  icon: string
}

export interface PainQuestion {
  index: string
  text: string
  roleIds: string[]
}

export interface ScenarioContribution {
  roleId: string
  action: string
}

export interface TeamScenario {
  id: string
  code: string
  title: string
  shortTitle: string
  summary: string
  contributions: ScenarioContribution[]
}

export interface CoachProfile {
  id: string
  name: string
  roleTitle: string
  category: 'AI技术教练' | '商业教练'
  monogram: string
  photo: string
  tagline: string
  highlights: string[]
}

export interface CourseStep {
  step: number
  code: string
  title: string
  meta: string
  bullets: string[]
  outcome?: string
  description?: string
  link?: {
    href: string
    label: string
  }
}

export interface FaqItem {
  question: string
  answer: string
}

export interface InterviewTopic {
  id: string
  letter: string
  title: string
  intro: string
  questions: { code: string; text: string; why: string }[]
}

export interface OnsiteSession {
  id: string
  visit: string
  title: string
  subtitle: string
  points: string[]
  practice: string
  output: string
}

export interface OnlineBlocker {
  id: string
  title: string
  symptom: string
  action: string
  standard: string
}

export type ScenarioCategory = 'all' | 'strategy' | 'brand' | 'ops' | 'org'

export interface ScenarioLibraryItem {
  id: string
  category: Exclude<ScenarioCategory, 'all'>
  categoryLabel: string
  title: string
  pain: string
  output: string
  moduleRef: string
}

export interface ScenarioAnatomy {
  id: string
  label: string
  title: string
  input: string
  aiWork: string
  humanGuard: string
  acceptance: string
}

export interface AssistantPrototype {
  id: string
  title: string
  audience: string
  knowledge: string
  workflow: string
  command: string
  acceptance: string
}
