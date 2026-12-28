import { Briefcase, Calendar, GraduationCap } from 'lucide-react'
import { accent } from '../theme'
import { education, experience } from '../data/portfolioData'

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-16 border-t border-zinc-200/70 bg-zinc-50/60 dark:border-zinc-800/70 dark:bg-zinc-900/30"
    >
      <div className="mx-auto max-w-4xl px-5 py-20 sm:px-8 sm:py-24">
        <header>
          <p className={`font-mono text-sm font-medium ${accent.text}`}>Career Path</p>
          <h2
            id="experience-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl"
          >
            Experience
          </h2>
        </header>

        <ol className="relative mt-12 border-l border-zinc-200 dark:border-zinc-800">
          {experience.map(({ role, company, dates, highlights }) => (
            <li key={`${role}-${dates}`} className="relative pb-12 pl-8 last:pb-0 sm:pl-10">
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className="absolute -left-[7px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-white ring-4 ring-zinc-50 dark:bg-zinc-950 dark:ring-zinc-950"
              >
                <span className={`h-2 w-2 rounded-full ${accent.dot}`} />
              </span>

              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                    {role}
                  </h3>
                  {company && (
                    <p className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 dark:text-zinc-400">
                      <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                      {company}
                    </p>
                  )}
                </div>
                <p className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1 font-mono text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {dates}
                </p>
              </div>

              <ul className="mt-4 space-y-2">
                {highlights.map((point) => (
                  <li
                    key={point}
                    className="relative pl-4 text-sm leading-relaxed text-zinc-600 before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-zinc-400 dark:text-zinc-400 dark:before:bg-zinc-600 sm:text-base"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        {/* Education */}
        <div className="mt-14 flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/60 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-start gap-3">
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ring-1 ring-inset ${accent.soft}`}
              aria-hidden="true"
            >
              <GraduationCap className="h-[18px] w-[18px]" />
            </span>
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                Education
              </p>
              <h3 className="mt-1 text-base font-semibold text-zinc-900 dark:text-zinc-50">
                {education.degree}
              </h3>
              {education.school && (
                <p className="mt-1 inline-flex flex-wrap items-center gap-x-1.5 text-sm font-medium text-zinc-600 dark:text-zinc-400">
                  {education.school}
                  {education.location && (
                    <>
                      <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-600">·</span>
                      <span className="font-normal text-zinc-500 dark:text-zinc-500">{education.location}</span>
                    </>
                  )}
                </p>
              )}
            </div>
          </div>
          <p className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-zinc-200 px-3 py-1 font-mono text-xs text-zinc-600 dark:border-zinc-800 dark:text-zinc-400 sm:ml-12">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            {education.dates}
          </p>
        </div>
      </div>
    </section>
  )
}
