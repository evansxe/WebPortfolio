import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { CV_EXCLUDED_PROJECT_SLUGS, CV_EXCLUDED_SKILL_NAMES, CV_EXPERIENCE_ORDER, cvRole, cvSummary } from '../data/cv'
import { education, experience, languages } from '../data/experience'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { skills } from '../data/skills'
import type { SkillCategory } from '../types'
import { withBase } from '../utils/base'
import { pickLocalized } from '../utils/localized'

const LINKEDIN_URL = 'https://www.linkedin.com/in/ivan-mart%C3%ADnez-company-03a4b7113/'
const GITHUB_URL = 'https://github.com/evansxe'
const SITE_URL = 'https://portfolio.devanforge.com/'
// Football Coach App's Google Play total — the single most-cited figure across the site's project copy.
const TOP_APP_USERS = '180K+'

const SKILL_CATEGORIES: { key: SkillCategory; labelKey: string }[] = [
  { key: 'languages', labelKey: 'skills.languages' },
  { key: 'mobile', labelKey: 'skills.mobile' },
  { key: 'web', labelKey: 'skills.web' },
  { key: 'cloud', labelKey: 'skills.cloud' },
  { key: 'ai', labelKey: 'skills.ai' },
  { key: 'methodologies', labelKey: 'skills.methodologies' },
]

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-serif text-base font-normal italic text-slate-900 print:text-[13px]">
      <span className="not-italic text-accent">—</span> {children}
    </h2>
  )
}

export default function Cv() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language

  const dualPlatformAppCount = projects.filter(
    (project) =>
      project.storeLinks.some((link) => link.store === 'ios') &&
      project.storeLinks.some((link) => link.store === 'android'),
  ).length

  const cvExperience = CV_EXPERIENCE_ORDER.map((override) => {
    const entry = experience.find((item) => item.company === override.company)
    return entry && { entry, override }
  }).filter((item): item is { entry: (typeof experience)[number]; override: (typeof CV_EXPERIENCE_ORDER)[number] } => Boolean(item))

  useEffect(() => {
    const timer = setTimeout(() => window.print(), 400)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <div className="no-print sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/95 px-6 py-3 backdrop-blur">
        <Link to="/" className="text-sm font-medium text-accent">
          {t('cv.backToPortfolio')}
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-dark"
        >
          {t('cv.print')}
        </button>
      </div>

      <main className="mx-auto max-w-3xl px-8 py-10 print:px-0 print:py-0">
        <header className="text-center">
          <div className="flex items-center justify-center gap-4 print:gap-[14px]">
            <img
              src={withBase(profile.photoUrl)}
              alt=""
              className="h-16 w-16 shrink-0 rounded-full border-2 border-accent object-cover print:h-[54px] print:w-[54px]"
            />
            <div className="text-left">
              <h1 className="font-serif text-3xl font-normal tracking-wide text-slate-900 print:text-[27px]">
                {profile.firstName} {profile.lastName}
              </h1>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.22em] text-accent print:mt-[4px] print:text-[11px]">
                {pickLocalized(cvRole, lang)}
              </p>
            </div>
          </div>

          <p className="mt-3 font-serif text-sm italic text-slate-600 print:mt-[5px] print:text-[11px]">
            “{pickLocalized(profile.quote, lang)}”
          </p>

          <div className="mt-2 print:mt-[2px]">
            <div className="h-[3px] bg-slate-900" />
            <div className="mt-[2px] h-px bg-slate-900" />
          </div>

          <div className="mt-2 flex flex-wrap justify-center gap-x-0 text-xs text-slate-600 print:mt-[6px] print:text-[10.5px]">
            <span>{pickLocalized(profile.location, lang)}</span>
            <span className="mx-2 text-accent print:mx-[7px]">·</span>
            <a href={`mailto:${profile.email}`} className="text-slate-600 hover:text-accent">
              {profile.email}
            </a>
            <span className="mx-2 text-accent print:mx-[7px]">·</span>
            <a href={LINKEDIN_URL} className="text-slate-600 hover:text-accent">
              linkedin.com/in/ivan-martinez-company
            </a>
            <span className="mx-2 text-accent print:mx-[7px]">·</span>
            <a href={GITHUB_URL} className="text-slate-600 hover:text-accent">
              github.com/evansxe
            </a>
          </div>
        </header>

        <div className="mt-4 text-center text-[11px] uppercase tracking-wide text-slate-600 print:mt-[6px] print:text-[9.5px]">
          <span className="mr-1 font-serif text-base font-bold not-italic text-accent print:text-[13px]">
            {profile.yearsExperience}+
          </span>{' '}
          {t('cv.statYears')}{' '}
          <span className="mx-3 normal-case text-slate-300 print:mx-[11px]">|</span>{' '}
          <span className="mr-1 font-serif text-base font-bold not-italic text-accent print:text-[13px]">
            {TOP_APP_USERS}
          </span>{' '}
          {t('cv.statUsers')}{' '}
          <span className="mx-3 normal-case text-slate-300 print:mx-[11px]">|</span>{' '}
          <span className="mr-1 font-serif text-base font-bold not-italic text-accent print:text-[13px]">
            {dualPlatformAppCount}
          </span>{' '}
          {t('cv.statPlatforms')}
        </div>

        <section className="mt-6 print:mt-2">
          <SectionHeading>{t('cv.summary')}</SectionHeading>
          <p className="mt-2 text-justify text-sm leading-snug text-slate-800 print:mt-0 print:text-[10.5px] print:leading-[1.42]">
            {pickLocalized(cvSummary, lang)}
          </p>
        </section>

        <section className="mt-6 break-inside-avoid print:mt-2">
          <SectionHeading>{t('skills.heading')}</SectionHeading>
          <div className="mt-2 flex flex-col gap-1 print:mt-0">
            {SKILL_CATEGORIES.map(({ key, labelKey }) => {
              const items = skills.filter(
                (skill) => skill.category === key && !CV_EXCLUDED_SKILL_NAMES.includes(skill.name),
              )
              if (items.length === 0) return null

              return (
                <p key={key} className="text-sm leading-snug text-slate-800 print:text-[10px] print:leading-[1.65]">
                  <span className="font-serif italic text-slate-900">{t(labelKey)}</span> —{' '}
                  {items.map((skill) => skill.name).join(', ')}
                </p>
              )
            })}
          </div>
        </section>

        <section className="mt-6 print:mt-2">
          <SectionHeading>{t('experience.heading')}</SectionHeading>
          <div className="mt-2 flex flex-col gap-3 print:mt-0 print:gap-[6px]">
            {cvExperience.map(({ entry, override }) => {
              const position = override.positionOverride ?? entry.position
              const description = override.summaryOverride ?? entry.description
              const visibleProjects = (entry.projects ?? []).filter(
                (project) => project.slug && !CV_EXCLUDED_PROJECT_SLUGS.includes(project.slug),
              )
              return (
                <div
                  key={entry.company}
                  className="break-inside-avoid border-l-2 border-indigo-50 pl-3 print:pl-[10px]"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <h3 className="text-sm font-bold text-slate-900 print:text-[11.5px]">
                      {pickLocalized(position, lang)}{' '}
                      <span className="font-normal text-slate-500">
                        — {entry.company}
                        {entry.companyNote && ` (${pickLocalized(entry.companyNote, lang)})`}
                      </span>
                    </h3>
                    <span className="text-[10px] font-medium uppercase tracking-wide text-slate-500 print:text-[9px]">
                      {pickLocalized(entry.period, lang)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm leading-snug text-slate-800 print:text-[10px] print:leading-[1.45]">
                    {pickLocalized(description, lang)}
                  </p>
                  <p className="mt-0.5 text-xs italic text-accent print:text-[9px]">{entry.tech.join(' · ')}</p>
                  {visibleProjects.length > 0 && (
                    <ul className="mt-1 flex flex-col gap-0.5 pl-4 text-sm leading-snug text-slate-800 print:text-[10px] print:leading-[1.45]">
                      {visibleProjects.map((entryProject) => {
                        const project = projects.find((p) => p.slug === entryProject.slug)
                        const achievement = project?.achievements[0]
                        if (!achievement) return null
                        return (
                          <li key={entryProject.slug} className="list-disc">
                            <span className="font-semibold text-slate-900">{entryProject.name}:</span>{' '}
                            {pickLocalized(achievement, lang)}
                          </li>
                        )
                      })}
                    </ul>
                  )}
                </div>
              )
            })}
          </div>
        </section>

        <section className="mt-6 break-inside-avoid print:mt-2">
          <SectionHeading>{t('cv.educationAndLanguages')}</SectionHeading>
          <div className="mt-2 flex flex-col gap-1 print:mt-0">
            {education.map((entry) => (
              <div
                key={entry.institution}
                className="flex flex-wrap items-baseline justify-between gap-x-3 text-sm print:text-[10.5px]"
              >
                <p className="text-slate-900">
                  <span className="font-bold">{pickLocalized(entry.degree, lang)}</span> — {entry.institution}
                </p>
                <span className="text-xs font-medium text-slate-500 print:text-[9px]">
                  {pickLocalized(entry.period, lang)}
                </span>
              </div>
            ))}
            <p className="mt-1 text-sm text-slate-800 print:text-[10.5px]">
              {languages.map((entry) => `${pickLocalized(entry.name, lang)} (${pickLocalized(entry.level, lang)})`).join(' · ')}
            </p>
          </div>
        </section>

        <footer className="mt-6 border-t border-slate-300 pt-2 text-center text-[10px] uppercase tracking-widest text-slate-400 print:mt-[7px] print:pt-[5px] print:text-[9px]">
          {t('cv.fullPortfolio')} {SITE_URL}
        </footer>
      </main>
    </div>
  )
}
