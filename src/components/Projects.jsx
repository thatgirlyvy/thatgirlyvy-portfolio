import { Code2, ExternalLink, Lock } from 'lucide-react'
import { accent } from '../theme'
import { projects } from '../data/portfolioData'

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-16">
      <div className="mx-auto max-w-6xl px-5 pt-10 pb-20 sm:px-8 sm:pt-14 sm:pb-24">
        <header className="max-w-2xl">
          <p className={`font-mono text-sm font-medium ${accent.text}`}>Selected Work</p>
          <h2
            id="projects-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl"
          >
            Featured Projects
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
            Web, mobile, and full-stack systems I&rsquo;ve designed and shipped, from personal
            builds to production software for real clients.
          </p>
        </header>

        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <li key={project.title} className="flex">
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function ProjectCard({ project }) {
  const { title, category, summary, tech, github, live, note } = project

  return (
    <article
      className={`group flex w-full flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md motion-reduce:transform-none dark:border-zinc-800 dark:bg-zinc-900/60 sm:p-7 ${accent.border}`}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${accent.soft}`}
        >
          <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
          {category}
        </span>
        {note && (
          <span className="rounded-full px-2.5 py-1 text-xs font-medium text-zinc-600 ring-1 ring-inset ring-zinc-200 dark:text-zinc-400 dark:ring-zinc-700">
            {note}
          </span>
        )}
      </div>

      <h3 className="mt-5 text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
        {title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
        {summary}
      </p>

      <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${title} tech stack`}>
        {tech.map((item) => (
          <li
            key={item}
            className="rounded-md bg-zinc-100 px-2.5 py-1 font-mono text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
          >
            {item}
          </li>
        ))}
      </ul>

      {/* mt-auto keeps the links aligned at the bottom across cards of different heights */}
      <div className="mt-auto pt-6">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-zinc-100 pt-5 dark:border-zinc-800">
        {github ? (
          <ExternalTextLink href={github} label={`View ${title} source code on GitHub`}>
            <GithubIcon className="h-4 w-4" aria-hidden="true" />
            Code
          </ExternalTextLink>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-500">
            <Lock className="h-4 w-4" aria-hidden="true" />
            Private / Client System
          </span>
        )}
        {live && (
          <ExternalTextLink href={live} label={`Open live demo of ${title}`}>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            Live Demo
          </ExternalTextLink>
        )}
      </div>
      </div>
    </article>
  )
}

function ExternalTextLink({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-zinc-700 transition-colors dark:text-zinc-300 ${accent.textHover} ${accent.focus}`}
    >
      {children}
    </a>
  )
}

// Drawn inline: newer lucide-react releases no longer ship brand logos.
function GithubIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  )
}
