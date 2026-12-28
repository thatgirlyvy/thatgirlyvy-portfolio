import { useEffect, useState } from 'react'
import { FileText, Menu, X } from 'lucide-react'
import { accent, NAV_LINKS, RESUME_URL, scrollToHash } from '../theme'
import logo from '../assets/logo-yvy.png'
import logoDark from '../assets/logo-yvy-dark.png'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  // Add the border and blur once the page has scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu on Escape or when the screen grows to desktop size.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const desktop = window.matchMedia('(min-width: 768px)')
    const onResize = (e) => e.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onResize)
    }
  }, [open])

  const handleNav = (e, href) => {
    scrollToHash(e, href)
    setOpen(false)
  }

  const solidBar = scrolled || open

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-colors duration-300 ${
        solidBar
          ? 'border-zinc-200/80 bg-white/75 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/75'
          : 'border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        {/* Logo + wordmark */}
        <a
          href="#home"
          onClick={(e) => handleNav(e, '#home')}
          aria-label="thatgirlyvy, back to top"
          className={`group flex items-center gap-2.5 rounded-md font-mono text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100 ${accent.focus}`}
        >
          <img
            src={logo}
            alt=""
            width="30"
            height="32"
            className="h-8 w-auto transition-transform duration-300 group-hover:-rotate-6 motion-reduce:transform-none dark:hidden"
          />
          <img
            src={logoDark}
            alt=""
            width="30"
            height="32"
            className="hidden h-8 w-auto transition-transform duration-300 group-hover:-rotate-6 motion-reduce:transform-none dark:block"
          />
          <span>thatgirlyvy</span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={(e) => handleNav(e, href)}
                  className={`rounded-md px-3 py-2 text-sm font-medium text-zinc-600 transition-colors dark:text-zinc-400 ${accent.textHover} ${accent.focus}`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`ml-3 inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold shadow-sm transition-colors ${accent.solid} ${accent.focus}`}
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            Resume
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className={`inline-flex h-10 w-10 items-center justify-center rounded-lg text-zinc-700 transition-colors hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800 md:hidden ${accent.focus}`}
        >
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </nav>

      {/* Mobile dropdown: animates height with the grid-rows technique */}
      <div
        id="mobile-menu"
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out md:hidden ${
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <ul className="mx-auto flex max-w-6xl flex-col gap-1 border-t border-zinc-200 px-5 py-4 dark:border-zinc-800 sm:px-8">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={(e) => handleNav(e, href)}
                  className={`block rounded-lg px-3 py-2.5 text-base font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800/70 ${accent.textHover} ${accent.focus}`}
                >
                  {label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className={`flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold shadow-sm transition-colors ${accent.solid} ${accent.focus}`}
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Resume
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  )
}
