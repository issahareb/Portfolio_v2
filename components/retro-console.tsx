'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { ArrowUpRight, Power, X } from 'lucide-react'
import { useLanguage } from './language-context'
import { GlassLanguageMenu } from './glass/language-menu'
import { langPath } from '@/lib/i18n'
import { OPEN_CONSENT_EVENT } from '@/lib/consent'
import { ConsoleAvatar, portraitUrl } from './console-avatar/console-avatar'
import { ConsoleProjects } from './console-projects'
import styles from './retro-console.module.css'

const EnquiryForm = dynamic(
  () => import('./enquiry-form').then((m) => m.EnquiryForm),
  { ssr: false },
)
type Phase = 'standby' | 'booting' | 'ready'
type Panel = 'projects' | 'contact' | null
const COPY = {
  de: {
    intro: 'Ich entwickle L.U.K.A.S.',
    hint: 'Drück auf Start.',
    power: 'Konsole einschalten',
    off: 'Konsole ausschalten',
    boot: 'Gleich geht’s los.',
    welcome: 'Schön, dass du da bist.',
    menu: 'Was möchtest du entdecken?',
    portfolio: 'Portfolio ansehen',
    projects: 'Projekte',
    contact: 'Kontakt aufnehmen',
    studio: 'Hareb Digital besuchen',
    close: 'Fenster schließen',
    ready: 'Bereit für deine Neugier.',
    skip: 'Direkt zum Portfolio',
    legal: 'Impressum',
    privacy: 'Datenschutz',
    contactTitle: 'Lass uns sprechen.',
    contactIntro: 'Schreib mir von deiner Idee oder melde dich direkt.',
    lang: 'Sprache',
    cookies: 'Cookie-Einstellungen',
  },
  en: {
    intro: 'I build L.U.K.A.S.',
    hint: 'Press Start.',
    power: 'Turn on console',
    off: 'Turn off console',
    boot: 'Here we go.',
    welcome: 'Glad you’re here.',
    menu: 'What would you like to explore?',
    portfolio: 'View portfolio',
    projects: 'Projects',
    contact: 'Get in touch',
    studio: 'Visit Hareb Digital',
    close: 'Close window',
    ready: 'Ready for your curiosity.',
    skip: 'Go straight to portfolio',
    legal: 'Legal notice',
    privacy: 'Privacy',
    contactTitle: 'Let’s talk.',
    contactIntro: 'Tell me about your idea or contact me directly.',
    lang: 'Language',
    cookies: 'Cookie settings',
  },
  es: {
    intro: 'Desarrollo L.U.K.A.S.',
    hint: 'Pulsa Start.',
    power: 'Encender la consola',
    off: 'Apagar la consola',
    boot: 'Empezamos.',
    welcome: 'Me alegra verte.',
    menu: '¿Qué quieres descubrir?',
    portfolio: 'Ver portfolio',
    projects: 'Proyectos',
    contact: 'Contactar',
    studio: 'Visitar Hareb Digital',
    close: 'Cerrar ventana',
    ready: 'Lista para tu curiosidad.',
    skip: 'Ir al portfolio',
    legal: 'Aviso legal',
    privacy: 'Privacidad',
    contactTitle: 'Hablemos.',
    contactIntro: 'Cuéntame tu idea o contacta directamente.',
    lang: 'Idioma',
    cookies: 'Preferencias de cookies',
  },
}
// The curves share one envelope so both ends of the trace always meet.
const signalPaths = Array.from({ length: 7 }, (_, i) =>
  Array.from({ length: 61 }, (_, j) => {
    const x = (j - 30) / 30
    const envelope = (1 - x * x) ** 4
    const y = 26 + envelope * (17 * Math.sin(x * 12 - i * .42) + 6 * Math.sin(x * 22 + i * .18))
    return (j ? 'L' : 'M') + j * 6 + ' ' + y.toFixed(1)
  }).join(''),
)

function Signal() {
  return (
    <svg viewBox="0 0 360 52" className={styles.signal} aria-hidden="true">
      {signalPaths.map((d, i) => <path key={i} d={d} />)}
    </svg>
  )
}

function Speaker({ className = '' }: { className?: string }) {
  return (
    <div className={`${styles.speaker} ${className}`} aria-hidden="true">
      {Array.from({ length: 16 }, (_, i) => (
        <i key={i} />
      ))}
    </div>
  )
}
export function RetroConsole() {
  const { lang, setLang } = useLanguage()
  const t = COPY[lang]
  const [phase, setPhase] = useState<Phase>('standby')
  const [panel, setPanel] = useState<Panel>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const firstKey = useRef<HTMLAnchorElement>(null)
  const panelOpener = useRef<HTMLElement | null>(null)
  const ready = phase === 'ready'
  useEffect(() => {
    if (phase !== 'booting') return
    const timer = window.setTimeout(
      () => setPhase('ready'),
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1050,
    )
    return () => window.clearTimeout(timer)
  }, [phase])
  useEffect(() => {
    if (!ready) return
    const frame = requestAnimationFrame(() =>
      firstKey.current?.focus({ preventScroll: true }),
    )
    return () => cancelAnimationFrame(frame)
  }, [ready])
  useEffect(() => {
    if (!panel || !dialog.current) return
    const element = dialog.current
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    element.showModal()
    return () => {
      element.close()
      document.body.style.overflow = overflow
      panelOpener.current?.focus({ preventScroll: true })
    }
  }, [panel])
  // Preserve existing section deep links after adding the entrance.
  useEffect(() => {
    const hash = window.location.hash
    if (hash === '#contact' || hash === '#work') {
      // Wait until the console has mounted before moving focus to its dialog.
      const frame = requestAnimationFrame(() => {
        setPhase('ready')
        setPanel(hash === '#work' ? 'projects' : 'contact')
      })
      return () => cancelAnimationFrame(frame)
    }
    if (['#lukas', '#lukas-einblick', '#benchmarks', '#about', '#stack', '#creative-skills', '#lukas-telefonie'].includes(hash))
      window.location.replace(`${langPath(lang, '/portfolio')}${hash}`)
  }, [lang])
  function openPanel(value: Panel, opener: HTMLElement) {
    panelOpener.current = opener
    setPanel(value)
  }
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className={styles.entrance}
      data-console-phase={phase}
    >
      <section
        id="top"
        className={styles.stage}
        aria-label="Issa Hareb Portfolio"
      >
        <div className={styles.cabinet} data-ready={ready}>
          {['topLeft', 'topRight', 'bottomLeft', 'bottomRight'].map((c) => (
            <span
              key={c}
              className={`${styles.screw} ${styles[c]}`}
              aria-hidden="true"
            />
          ))}
          <div className={styles.caseHeader}>
            <span className={styles.wordmark}>
              {ready ? <>ISSA<span>HAREB.</span></> : <>ih<span>.</span></>}
            </span>
            <div className={styles.status}>
              <i aria-hidden="true" />
              {ready ? 'ONLINE' : 'STANDBY'}
            </div>
          </div>
          <div className={styles.face}>
            <div className={styles.monitor} aria-busy={phase === 'booting'}>
              <div className={styles.screen}>
                {ready ? (
                  <div className={styles.welcome}>
                    <ConsoleAvatar paused={panel !== null} />
                    <h1>{t.welcome}</h1>
                    <p>{t.menu}</p>
                  </div>
                ) : (
                  <div className={styles.intro}>
                    <h1>Issa Hareb<span>.</span></h1>
                    <p>{phase === 'booting' ? t.boot : t.intro}</p>
                    <Signal />
                  </div>
                )}
                {phase === 'booting' && (
                  <div className={styles.bootTrack} aria-hidden="true">
                    <link rel="preload" as="image" href={portraitUrl} />
                    <span />
                  </div>
                )}
              </div>
            </div>
            <div className={styles.hardware}>
              <Speaker />
              <button
                className={styles.power}
                type="button"
                aria-label={phase !== 'standby' ? t.off : `Start – ${t.power}`}
                aria-pressed={phase !== 'standby'}
                aria-controls={ready ? 'console-menu' : undefined}
                onClick={() =>
                  setPhase(phase === 'standby' ? 'booting' : 'standby')
                }
              >
                {ready ? <X aria-hidden="true" /> : <Power aria-hidden="true" />}
                {!ready && <span className={styles.powerLabel} aria-hidden="true">START</span>}
              </button>
            </div>
          </div>
          {ready && (
            <>
              <Speaker className={styles.centerSpeaker} />
              <nav
                id="console-menu"
                className={styles.keys}
                aria-label={t.menu}
              >
                <Link
                  ref={firstKey}
                  href={langPath(lang, '/portfolio')}
                  className={`${styles.key} ${styles.primaryKey}`}
                >
                  <span>01</span>
                  <strong>{t.portfolio}</strong>
                  <ArrowUpRight aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  className={styles.key}
                  onClick={(e) => openPanel('projects', e.currentTarget)}
                >
                  <span>02</span>
                  <strong>{t.projects}</strong>
                  <ArrowUpRight aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className={styles.key}
                  onClick={(e) => openPanel('contact', e.currentTarget)}
                >
                  <span>03</span>
                  <strong>{t.contact}</strong>
                  <ArrowUpRight aria-hidden="true" />
                </button>
                <a
                  href={`https://hareb.digital/${lang === 'de' ? '' : `${lang}/`}`}
                  className={`${styles.key} ${styles.darkKey}`}
                >
                  <span>04</span>
                  <strong>{t.studio}</strong>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </nav>
              <div className={styles.caseFooter}>
                <span>{t.ready}</span>
                <span aria-hidden="true">● ● ━</span>
              </div>
            </>
          )}
        </div>
        <nav className={styles.shortcuts} aria-label={t.skip}>
          <Link href={langPath(lang, '/portfolio#lukas-einblick')}>L.U.K.A.S.</Link>
          <Link href={langPath(lang, '/portfolio#work')}>{t.projects}</Link>
          <Link href={langPath(lang, '/portfolio#benchmarks')} data-track-id="lukas-benchmarks">
            Benchmarks
          </Link>
        </nav>
        <footer className={styles.footer}>
          <Link href={langPath(lang, '/portfolio')}>{t.skip}</Link>
          <div>
            <Link href={langPath(lang, '/impressum')}>{t.legal}</Link>
            <Link href={langPath(lang, '/datenschutz')}>{t.privacy}</Link>
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))
              }
            >
              {t.cookies}
            </button>
            <GlassLanguageMenu
              label={t.lang}
              value={lang}
              onChange={setLang}
              placement="up"
            />
          </div>
        </footer>
      </section>
      <span className={styles.srOnly} role="status">
        {phase === 'booting' ? t.boot : ready ? t.menu : t.hint}
      </span>
      {panel && (
        <dialog
          ref={dialog}
          className={`${styles.dialog} ${panel === 'projects' ? styles.projectDialog : ''}`}
          aria-labelledby="console-panel-title"
          onCancel={(e) => {
            e.preventDefault()
            setPanel(null)
          }}
          onClose={() => setPanel(null)}
          onClick={(e) => {
            if (e.target === e.currentTarget) setPanel(null)
          }}
        >
          <div className={styles.dialogInner}>
            <header className={styles.dialogHeader}>
              <h2 id="console-panel-title">
                {panel === 'projects' ? t.projects : t.contactTitle}
              </h2>
              <button
                type="button"
                aria-label={t.close}
                onClick={() => setPanel(null)}
                autoFocus
              >
                <X aria-hidden="true" />
              </button>
            </header>
            {panel === 'projects' ? (
              <ConsoleProjects />
            ) : (
              <div className={styles.contactPanel}>
                <p>{t.contactIntro}</p>
                <div className={styles.directContact}>
                  <a href="mailto:kontakt@hareb.digital">
                    kontakt@hareb.digital
                  </a>
                  <a href="tel:+4920185393123" data-track-id="lukas-portfolio-call">L.U.K.A.S. · +49 201 85393123</a>
                </div>
                <div className={styles.contactForm}>
                  <EnquiryForm />
                </div>
              </div>
            )}
          </div>
        </dialog>
      )}
    </main>
  )
}
