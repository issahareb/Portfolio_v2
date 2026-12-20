import { ArrowUpRight, ChartNoAxesColumn, Phone } from 'lucide-react'
import { langPath } from '@/lib/i18n'
import styles from './lukas-phone.module.css'

const COPY = {
  de: {
    tests: 'Vier eigene Benchmarks',
    heading: 'L.U.K.A.S. im Test',
    result: 'Mein KI-Agent beantwortete 196 von 200 Fragen richtig. Dafür habe ich ihn zweimal mit denselben 100 fiktiven Geschäftsfällen getestet.',
    results: 'Alle Ergebnisse ansehen',
    phone: 'KI am Telefon testen',
    label: 'L.U.K.A.S. / Telefonie',
    title: 'Sprich mit L.U.K.A.S.',
    description: 'Du kannst meinen KI-Assistenten auch anrufen. Frag ihn, wie er Aufgaben plant oder wann er deine Freigabe braucht.',
    call: 'L.U.K.A.S. anrufen',
    note: 'Du sprichst mit einer KI. Es gilt dein Telefontarif.',
  },
  en: {
    tests: 'Four tests I ran',
    heading: 'Testing L.U.K.A.S.',
    result: 'My AI agent gave 196 correct answers out of 200 across two runs of 100 simulated business cases.',
    results: 'See all results',
    phone: 'Try the AI by phone',
    label: 'L.U.K.A.S. / Phone',
    title: 'Talk to L.U.K.A.S.',
    description: 'You can also call my AI assistant. Ask how it plans tasks or when it needs your approval.',
    call: 'Call L.U.K.A.S.',
    note: 'You’ll speak to an AI. Your usual call charges apply.',
  },
  es: {
    tests: 'Cuatro pruebas propias',
    heading: 'L.U.K.A.S. a prueba',
    result: 'Mi agente de IA acertó 196 de 200 respuestas en dos rondas de 100 casos empresariales ficticios.',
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
        <p className={styles.label}><Icon size={16} aria-hidden="true" />{console ? t.tests : t.label}</p>
        <h2 id="lukas-phone-title">{console ? t.heading : t.title}</h2>
        <p className={styles.description}>{console ? t.result : t.description}</p>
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
