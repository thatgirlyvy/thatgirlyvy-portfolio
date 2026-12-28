import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Briefcase, Check, Copy, Mail, MapPin, Send } from 'lucide-react'
import { accent } from '../theme'
import { contactInfo } from '../data/portfolioData'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

const inputClass = `block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 shadow-sm placeholder:text-zinc-400 transition-colors focus:outline-none focus:ring-2 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 ${accent.field}`

const EMPTY_FORM = { name: '', email: '', message: '' }

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-16">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <header className="max-w-2xl">
          <p className={`font-mono text-sm font-medium ${accent.text}`}>Get In Touch</p>
          <h2
            id="contact-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl"
          >
            Let&rsquo;s Build Something Together
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
            Recruiters, hiring managers, and collaborators: I&rsquo;d love to hear about
            software, mobile or full-stack roles. Send a message and
            I&rsquo;ll get back to you soon.
          </p>
        </header>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.3fr] lg:gap-8">
          <ContactCard />
          <ContactForm />
        </div>
      </div>
    </section>
  )
}

function ContactCard() {
  const { email, location, availability, linkedin, github } = contactInfo

  return (
    <aside className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/60 sm:p-7">
      <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
        Contact details
      </h3>

      <dl className="mt-6 space-y-5">
        <DetailRow icon={MapPin} label="Location">
          {location}
        </DetailRow>
        <DetailRow icon={Briefcase} label="Availability">
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
            {availability}
          </span>
        </DetailRow>
        <DetailRow icon={Mail} label="Email">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <a
              href={`mailto:${email}`}
              className={`break-all rounded-sm font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-4 transition-colors dark:text-zinc-100 dark:decoration-zinc-600 ${accent.textHover} ${accent.focus}`}
            >
              {email}
            </a>
            <CopyEmailButton email={email} />
          </div>
        </DetailRow>
      </dl>

      <div className="mt-8 flex flex-wrap gap-3 border-t border-zinc-100 pt-6 dark:border-zinc-800 lg:mt-auto">
        <SocialButton href={linkedin} label="LinkedIn" Icon={LinkedinIcon} />
        <SocialButton href={github} label="GitHub" Icon={GithubIcon} />
      </div>
    </aside>
  )
}

function DetailRow({ icon: Icon, label, children }) {
  return (
    <div className="flex gap-3">
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ring-1 ring-inset ${accent.soft}`}
        aria-hidden="true"
      >
        <Icon className="h-4 w-4" />
      </span>
      <div className="min-w-0">
        <dt className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          {label}
        </dt>
        <dd className="mt-1 text-sm text-zinc-800 dark:text-zinc-200 sm:text-base">{children}</dd>
      </div>
    </div>
  )
}

function CopyEmailButton({ email }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      // Clipboard API blocked (e.g. insecure context): fall back to a hidden textarea.
      const el = document.createElement('textarea')
      el.value = email
      el.setAttribute('readonly', '')
      el.style.position = 'absolute'
      el.style.left = '-9999px'
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      el.remove()
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${accent.focus} ${
        copied
          ? 'border-emerald-500/40 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300'
          : 'border-zinc-300 text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800'
      }`}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5" aria-hidden="true" />
      ) : (
        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
      )}
      <span aria-live="polite">{copied ? 'Copied!' : 'Copy Email'}</span>
    </button>
  )
}

function SocialButton({ href, label, Icon }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (opens in a new tab)`}
      className={`group inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-zinc-800 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800 ${accent.border} ${accent.focus}`}
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
      {label}
      <ArrowUpRight
        className="h-3.5 w-3.5 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </a>
  )
}

function ContactForm() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'sent' | 'error'
  const [errorMessage, setErrorMessage] = useState('')

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const fail = (message) => {
    setErrorMessage(message)
    setStatus('error')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Spam trap: real visitors never see or fill the hidden "_gotcha" field.
    if (e.currentTarget.elements._gotcha?.value) return

    if (!contactInfo.formspreeId) {
      console.warn('Contact form: set contactInfo.formspreeId in src/data/portfolioData.js')
      return fail(`The contact form isn't connected yet. Please email me at ${contactInfo.email}.`)
    }

    setStatus('sending')
    try {
      // Formspree emails each submission to the address on your Formspree account.
      // Replying to that email goes straight to the sender (taken from the "email" field).
      const res = await fetch(`https://formspree.io/f/${contactInfo.formspreeId}`, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          _subject: `Portfolio message from ${form.name}`,
        }),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        const detail = data.errors?.map((err) => err.message).join(' ')
        return fail(detail || `Your message couldn't be sent. Please email me at ${contactInfo.email}.`)
      }

      setStatus('sent')
      setForm(EMPTY_FORM)
    } catch {
      fail(`Network error: your message wasn't sent. Please try again or email me at ${contactInfo.email}.`)
    }
  }

  if (status === 'sent') {
    return (
      <div
        role="status"
        className="flex flex-col items-center justify-center rounded-2xl border border-zinc-200 bg-white p-8 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-900/60 sm:p-10"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-1 ring-inset ring-emerald-600/20 dark:bg-emerald-500/10 dark:text-emerald-400 dark:ring-emerald-400/30">
          <Check className="h-6 w-6" aria-hidden="true" />
        </span>
        <h3 className="mt-5 text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Thanks for reaching out!
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          Your message has been received. I&rsquo;ll get back to you as soon as I can.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className={`mt-6 rounded-sm text-sm font-medium ${accent.text} hover:underline ${accent.focus}`}
        >
          Send another message
        </button>
      </div>
    )
  }

  const sending = status === 'sending'

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Contact form"
      className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/60 sm:p-7"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="contact-name" label="Name">
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={form.name}
            onChange={update}
            placeholder="Jane Doe"
            className={inputClass}
          />
        </Field>
        <Field id="contact-email" label="Email">
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={update}
            placeholder="jane@company.com"
            className={inputClass}
          />
        </Field>
        <Field id="contact-message" label="Message" className="sm:col-span-2">
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            required
            value={form.message}
            onChange={update}
            placeholder="Tell me about the role or project…"
            className={`${inputClass} resize-y`}
          />
        </Field>
      </div>

      {/* Honeypot for bots: hidden from people and screen readers */}
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      {status === 'error' && (
        <p role="alert" className="mt-4 text-sm text-red-600 dark:text-red-400">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold shadow-sm transition-colors disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto ${accent.solid} ${accent.focus}`}
      >
        {sending ? 'Sending…' : 'Send Message'}
        <Send className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  )
}

function Field({ id, label, className = '', children }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-zinc-800 dark:text-zinc-200">
        {label}
      </label>
      {children}
    </div>
  )
}
