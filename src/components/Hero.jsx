import { ArrowRight, Mail } from 'lucide-react'
import { accent, scrollToHash } from '../theme'

// Swap these placeholder links for your own.
const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/thatgirlyvy/', Icon: GithubIcon },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ayuk-yvanna-chelsea-04370b22b/', Icon: LinkedinIcon },
  { label: 'Email', href: 'mailto:yvannaayuk@yahoo.com', Icon: Mail },
]

const STACK = ['Flutter' , 'Java / Spring Boot', 'Angular', 'React JS / Native', 'Python', 'AWS']

export default function Hero() {
  return (
    <section
      id="home"
      className="relative scroll-mt-16 overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Subtle background grid, fading toward the edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(113_113_122/0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgb(113_113_122/0.08)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-14 pb-10 sm:px-8 lg:grid-cols-[1.5fr_1fr] lg:gap-16 lg:pt-24 lg:pb-14">
        {/* Left: intro */}
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-3 py-1 text-xs font-medium text-zinc-700 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300 sm:text-sm">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Open to Software, Mobile &amp; Full-Stack Roles
          </p>

          <p className={`mt-8 font-mono text-sm font-medium ${accent.text}`}>@thatgirlyvy</p>

          <h1
            id="hero-heading"
            className="mt-3 text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl lg:text-6xl"
          >
            Hi, I&rsquo;m Ayuk Yvanna Chelsea —{' '}
            <span className="block text-zinc-500 dark:text-zinc-400">Software Engineer.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
            I'm a software engineer with 3+ years of experience taking apps from design to client handover.
            I started my career in Cameroon, where I earned my master's degree in computer science and electronics, and built tools for financial institutions, power supply companies and transportation industries.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              onClick={(e) => scrollToHash(e, '#projects')}
              className={`group inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold shadow-sm transition-colors ${accent.solid} ${accent.focus}`}
            >
              View Projects
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#contact"
              onClick={(e) => scrollToHash(e, '#contact')}
              className={`inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-800 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800 ${accent.border} ${accent.focus}`}
            >
              Get in Touch
            </a>
          </div>

          <ul className="mt-8 flex items-center gap-2" aria-label="Social links">
            {SOCIALS.map(({ label, href, Icon }) => {
              const external = href.startsWith('http')
              return (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    title={label}
                    {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800 ${accent.textHover} ${accent.focus}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </a>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Right on desktop, below on mobile: core stack */}
        <aside
          aria-labelledby="stack-heading"
          className="rounded-2xl border border-zinc-200 bg-white/70 p-6 shadow-sm backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/60 sm:p-7"
        >
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
          </div>
          <h2
            id="stack-heading"
            className="mt-5 font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400"
          >
            <span className={accent.text}>const</span> coreStack =
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {STACK.map((tech) => (
              <li
                key={tech}
                className={`rounded-md px-3 py-1.5 font-mono text-xs font-medium ring-1 ring-inset sm:text-sm ${accent.soft}`}
              >
                {tech}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}

// Brand icons drawn inline: newer lucide-react releases no longer ship brand logos.
function GithubIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  )
}

function LinkedinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}
