// Shared look-and-feel for the portfolio.
// Accent colors come from the logo: "brand" is its teal, "ember" its orange.
// Both palettes are defined in src/index.css (@theme); tweak the hex values there.
// Keep each class written out in full so Tailwind can find it when it scans the source.

export const accent = {
  text: 'text-brand-600 dark:text-brand-300',
  textHover: 'hover:text-brand-600 dark:hover:text-brand-300',
  solid:
    'bg-brand-700 text-white hover:bg-brand-600 dark:bg-brand-300 dark:text-brand-950 dark:hover:bg-brand-200',
  soft: 'bg-brand-50 text-brand-700 ring-brand-600/20 dark:bg-brand-400/10 dark:text-brand-200 dark:ring-brand-300/30',
  dot: 'bg-ember-500',
  border: 'hover:border-brand-500/60 dark:hover:border-brand-300/60',
  field: 'focus:border-brand-500 focus:ring-brand-500/20 dark:focus:border-brand-300',
  focus:
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 dark:focus-visible:outline-brand-300',
}

export const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export const RESUME_URL = '/resume.pdf'

// Smooth-scrolls to an in-page anchor. Honors reduced-motion and updates the URL hash.
export function scrollToHash(event, href) {
  if (!href?.startsWith('#')) return
  const target = document.querySelector(href)
  if (!target) return
  event.preventDefault()
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
  history.replaceState(null, '', href)
}
