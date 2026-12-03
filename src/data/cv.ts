import type { LocalizedText } from '../types'

// The CV is a static, downloadable PDF aimed at recruiters screening for a
// senior Android role — tighter and more targeted than the portfolio site's
// own bio/timeline, which stays framed around the Devan Forge identity.

export const cvRole: LocalizedText = {
  en: 'Senior Android Developer · Kotlin · Jetpack Compose · KMP',
  es: 'Desarrollador Android Senior · Kotlin · Jetpack Compose · KMP',
}

export const cvSummary: LocalizedText = {
  en: "Senior Android developer with 10 years of experience, the last 6 remote for Teamwire (secure enterprise messaging, Munich), where I led the migration to Kotlin, Jetpack Compose, Hilt, and Room, and owned Play Store releases and MDM distribution. Also ship independent apps end to end as Devan Forge, including Football Coach App (Kotlin Multiplatform, 180K+ users, 4.3★ on Google Play) and TriboFit, both with their own Django REST backends. English C2.",
  es: 'Desarrollador Android senior con 10 años de experiencia, los últimos 6 en remoto para Teamwire (mensajería segura empresarial, Múnich), donde lideré la migración a Kotlin, Jetpack Compose, Hilt y Room, y fui responsable de las releases en Play Store y la distribución por MDM. Además, publico apps propias de principio a fin como Devan Forge, entre ellas Football Coach App (Kotlin Multiplatform, 180K+ usuarios, 4,3★ en Google Play) y TriboFit, ambas con backend propio en Django REST. Inglés C2.',
}

interface CvExperienceOverride {
  company: string
  /** Replaces the role title shown for this entry on the CV only. */
  positionOverride?: LocalizedText
  /** Replaces the description with a one-line version for short stints. */
  summaryOverride?: LocalizedText
}

// Order and framing tailored for a senior Android screen: strongest and most
// relevant role first, Devan Forge re-labeled as independent Android/KMP work
// rather than "Full Stack" so it doesn't read as the applicant's day job.
export const CV_EXPERIENCE_ORDER: CvExperienceOverride[] = [
  { company: 'Teamwire' },
  {
    company: 'Devan Forge',
    positionOverride: {
      en: 'Android / KMP Developer',
      es: 'Desarrollador Android / KMP',
    },
  },
  { company: 'Diusframi' },
  {
    company: 'Nubeser Soluciones',
    summaryOverride: {
      en: 'Sole Android developer across multiple apps, combining hands-on development with product analysis, PHP/JavaScript backend and web work, and direct client support.',
      es: 'Único desarrollador Android en varias aplicaciones, combinando desarrollo con análisis de producto, backend y web en PHP/JavaScript, y soporte directo a clientes.',
    },
  },
  {
    company: 'TAG Ingenieros',
    summaryOverride: {
      en: 'Short independent stint building ERP software with RFID integration on OpenXAVA (Java), alongside cross-platform apps with Cordova.',
      es: 'Etapa breve e independiente desarrollando software ERP con integración RFID sobre OpenXAVA (Java), además de apps multiplataforma con Cordova.',
    },
  },
  { company: 'MedicalEGuides' },
]

// Keeps the CV's project list to the strongest, most relevant shipped work.
export const CV_EXCLUDED_PROJECT_SLUGS = ['digidex', 'portfolio-website']

// Keeps the CV's skills line focused; the full history still shows on the site.
export const CV_EXCLUDED_SKILL_NAMES = ['AngularJS', 'greenDao']
