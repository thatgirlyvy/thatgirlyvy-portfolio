import { Mail } from 'lucide-react'
import { accent, NAV_LINKS, scrollToHash } from '../theme'
import { contactInfo } from '../data/portfolioData'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

const SOCIALS = [
  { label: 'GitHub', href: contactInfo.github, Icon: GithubIcon, external: true },
  { label: 'LinkedIn', href: contactInfo.linkedin, Icon: LinkedinIcon, external: true },
  { label: 'Email', href: `mailto:${contactInfo.email}`, Icon: Mail, external: false },
]

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-10 text-center sm:px-8 md:flex-row md:justify-between md:text-left">
        <p className="max-w-md text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
          &copy; {new Date().getFullYear()}{' '}
          <span className="font-mono font-semibold text-zinc-800 dark:text-zinc-200">thatgirlyvy</span>{' '}
          — Ayuk Yvanna Chelsea. Built with React, Vite &amp; Tailwind CSS.
        </p>

        <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={(e) => scrollToHash(e, href)}
                    className={`rounded-sm text-sm text-zinc-600 transition-colors dark:text-zinc-400 ${accent.textHover} ${accent.focus}`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <span className="hidden h-4 w-px bg-zinc-200 dark:bg-zinc-800 sm:block" aria-hidden="true" />

          <ul className="flex items-center gap-1" aria-label="Social links">
            {SOCIALS.map(({ label, href, Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  title={label}
                  {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800 ${accent.textHover} ${accent.focus}`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
