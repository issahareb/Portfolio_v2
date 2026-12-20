import { ArrowUpRight, ChartNoAxesColumn, Phone } from 'lucide-react'
import { langPath } from '@/lib/i18n'
import styles from './lukas-phone.module.css'

const COPY = {
  de: {
    solved: 'Programmieraufgaben gelöst',
    result: 'Mein adaptiver Einzellauf ergab zunächst 278 Lösungen. Nach 16 Wiederholungen wegen einer Unterbrechung waren es 289.',
    pending: 'Unabhängige Prüfung angefragt, Ergebnis offen.',
    results: 'Alle Ergebnisse ansehen',
    phone: 'KI am Telefon testen',
    label: 'L.U.K.A.S. / Telefonie',
    title: 'Sprich mit L.U.K.A.S.',
    description: 'Du kannst meinen KI-Assistenten auch anrufen. Frag ihn, wie er Aufgaben plant oder wann er deine Freigabe braucht.',
    call: 'L.U.K.A.S. anrufen',
    note: 'Du sprichst mit einer KI. Es gilt dein Telefontarif.',
  },
  en: {
    solved: 'coding tasks solved',
    result: 'My single adaptive run went from 278 to 289 solutions after 16 retries following an interruption.',
    pending: 'Independent review requested and pending.',
    results: 'See all results',
    phone: 'Try the AI by phone',
    label: 'L.U.K.A.S. / Phone',
    title: 'Talk to L.U.K.A.S.',
    description: 'You can also call my AI assistant. Ask how it plans tasks or when it needs your approval.',
    call: 'Call L.U.K.A.S.',
    note: 'You’ll speak to an AI. Your usual call charges apply.',
  },
  es: {
    solved: 'tareas de programación resueltas',
    result: 'En mi única prueba adaptativa, el resultado pasó de 278 a 289 tras repetir 16 tareas por una interrupción.',
    pending: 'Verificación independiente solicitada y pendiente.',
    results: 'Ver todos los resultados',
    phone: 'Probar la IA por teléfono',
    label: 'L.U.K.A.S. / Teléfono',
    title: 'Habla con L.U.K.A.S.',
    description: 'También puedes llamar a mi asistente de IA. Pregúntale cómo planifica las tareas o cuándo necesita tu autorización.',
    call: 'Llamar a L.U.K.A.S.',
    note: 'Hablarás con una IA. Se aplica tu tarifa telefónica.',
  },
} as const

export function LukasPhone({ lang, console = false }: { lang: keyof typeof COPY; console?: boolean }) {
  const t = COPY[lang]
  const Icon = console ? ChartNoAxesColumn : Phone
  return (
    <section id="lukas-telefonie" className={styles.section} data-console={console} aria-labelledby="lukas-phone-title">
      <div className={styles.copy}>
        <p className={styles.label}><Icon size={16} aria-hidden="true" />{console ? 'L.U.K.A.S. · Claw-SWE-Bench' : t.label}</p>
        <h2 id="lukas-phone-title">{console ? (
          <><span className={styles.score}>289<span>/350</span></span> {t.solved}</>
        ) : t.title}</h2>
        <p className={styles.description}>{console ? t.result : t.description}</p>
        {console && <p className={styles.note}>{t.pending}</p>}
      </div>
      <div className={styles.action}>
        {console && (
          <a className={styles.primary} href={langPath(lang, '/portfolio') + '#benchmarks'} data-track-id="lukas-benchmarks">
            {t.results}
            <ArrowUpRight size={20} aria-hidden="true" />
          </a>
        )}
        <a className={console ? styles.secondary : styles.primary} href="tel:+4920185393123" data-track-id="lukas-portfolio-call">
          {console ? <><Phone size={14} aria-hidden="true" />{t.phone}</> : <>
            <span>{t.call}<small>+49 201 85393123</small></span>
            <ArrowUpRight size={21} strokeWidth={1.7} aria-hidden="true" />
          </>}
        </a>
        <p className={styles.note}>{t.note}</p>
      </div>
    </section>
  )
}
