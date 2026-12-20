'use client'

import { useState } from 'react'
import { ArrowDown, ArrowUpRight, CircleCheck, Layers3, RotateCcw } from 'lucide-react'
import type { Lang } from '@/lib/i18n'
import { handleAnchorClick } from '@/lib/scroll-to'
import styles from './lukas-preview.module.css'

const copy = {
  de: {
    label: 'Mein KI-Assistent',
    steps: [
      [
        'Gedächtnis',
        'Eine Kundin verschiebt ihren Rückruf. Für mich muss nachvollziehbar sein, welche Nachricht die neue Uhrzeit belegt. Deshalb verknüpfe ich Angaben mit ihrer Quelle.',
      ],
      [
        'Freigabe',
        'Eine gespeicherte Uhrzeit ist noch keine Erlaubnis zum Anrufen. Im Code lege ich fest, wann der Assistent eine Freigabe einholen muss.',
      ],
      [
        'Fortsetzen',
        'Bei einer Unterbrechung zählt der letzte bestätigte Stand. In meinem Rückrufbeispiel muss die neue Uhrzeit erhalten bleiben und der Anruf darf nur einmal eingeplant werden.',
      ],
    ],
    explore: 'Gedächtnis erkunden',
    work: 'Weitere Projekte',
    demo: 'Rückruf durchspielen',
    controls: 'Technische Entscheidungen',
    labelTest: 'Eigener Test mit Grok 4.7',
    score: 'richtige Antworten in beiden Varianten',
    result:
      '28 % weniger Modellkosten pro richtiger Antwort, wenn L.U.K.A.S. Fall und Regel vorab lädt, verglichen mit dem Werkzeugabruf durch Grok.',
    limits:
      '100 fiktive Geschäftsfälle mit bekannten IDs, zweimal geprüft. Gegenüber einem Kontrollprogramm mit gleicher Vorbereitung blieben 2,66 % Unterschied. Das kann Zufall sein. Die Gesamtkosten im Betrieb wurden nicht gemessen.',
    report: 'Testbericht und Rohdaten',
  },
  en: {
    label: 'My AI assistant',
    steps: [
      [
        'Memory',
        'A customer reschedules a callback. I want to know which message confirms the new time, so I link stored information to its source.',
      ],
      [
        'Approval',
        'Knowing the time of a call does not give the assistant permission to make it. I define in code which actions require approval.',
      ],
      [
        'Resume',
        'When a task is interrupted, the last confirmed state matters. In my example, the new time must be retained and only one callback should be scheduled.',
      ],
    ],
    explore: 'Explore memory',
    work: 'More projects',
    demo: 'Try the callback',
    controls: 'Engineering decisions',
    labelTest: 'My test with Grok 4.7',
    score: 'correct answers in both setups',
    result:
      'Model cost per correct answer fell by 28% when L.U.K.A.S. fetched the case and rule in advance, compared with Grok calling tools.',
    limits:
      '100 synthetic business cases with known IDs, tested twice. The 2.66% difference against a control program with identical preparation may be due to chance. Overall operating costs were outside this test.',
    report: 'Test report and data',
  },
  es: {
    label: 'Mi asistente de IA',
    steps: [
      [
        'Memoria',
        'Una clienta cambia la hora de una llamada. Quiero saber qué mensaje confirma la nueva hora. Por eso vinculo cada dato con su fuente.',
      ],
      [
        'Permiso',
        'Saber la hora de una llamada no basta para tener permiso para hacerla. Defino en el código cuándo hay que pedir autorización.',
      ],
      [
        'Reanudar',
        'Tras una pausa importa el último estado confirmado. En mi ejemplo debe conservarse la nueva hora y la llamada solo debe programarse una vez.',
      ],
    ],
    explore: 'Explorar la memoria',
    work: 'Más proyectos',
    demo: 'Probar la llamada',
    controls: 'Decisiones técnicas',
    labelTest: 'Prueba propia con Grok 4.7',
    score: 'respuestas correctas en ambas variantes',
    result:
      'El coste del modelo por acierto bajó un 28 % al cargar el caso y la regla con L.U.K.A.S. antes de la consulta, frente al uso de herramientas por Grok.',
    limits:
      '100 casos empresariales ficticios con identificadores conocidos, probados dos veces. La diferencia del 2,66 % frente a un control con la misma preparación puede deberse al azar. No medí los costes operativos totales.',
    report: 'Informe y datos en inglés',
  },
}

const icons = [Layers3, CircleCheck, RotateCcw]
const report = 'https://github.com/issahareb/Lukas_autonom/blob/main/docs/benchmarks/grok-4.7/README'

// The illustration is deliberately independent of the interactive knowledge graph.
// Reuse the dashboard still and a small set of SVG paths. No second 3D renderer.
function Orbit() {
  return (
    <div className={styles.art} aria-hidden="true">
      <svg viewBox="-320 -320 640 640" fill="none" focusable="false">
        <defs>
          <linearGradient id="preview-light" x1="0%" y1="0%" x2="95%" y2="100%">
            <stop stopColor="#489cff" stopOpacity=".16" />
            <stop offset=".23" stopColor="#90deff" />
            <stop offset=".46" stopColor="#9b78ff" stopOpacity=".25" />
            <stop offset=".65" stopColor="#bf79ff" stopOpacity=".5" />
            <stop offset=".86" stopColor="#ffe8ff" />
            <stop offset="1" stopColor="#a07aff" stopOpacity=".2" />
          </linearGradient>
          <radialGradient id="preview-star">
            <stop stopColor="white" />
            <stop offset=".11" stopColor="#ebeaff" />
            <stop offset=".22" stopColor="#b89aff" stopOpacity=".65" />
            <stop offset="1" stopColor="#846dfd" stopOpacity="0" />
          </radialGradient>
          <g id="preview-coil">
            {Array.from({ length: 28 }, (_, i) => (
              <ellipse
                key={i}
                rx={279 - i * 2.35}
                ry={109 + i * 2.5}
                transform={'rotate(' + i * 1.65 + ')'}
                stroke="url(#preview-light)"
                strokeWidth={i % 9 === 0 ? 1.35 : 0.7}
                opacity={0.32 + i * 0.018}
              />
            ))}
          </g>
        </defs>
        <g className={styles.threads}>
          <use href="#preview-coil" transform="rotate(-52)" />
          <use href="#preview-coil" transform="rotate(71)" />
          <use href="#preview-coil" transform="rotate(189)" />
        </g>
        <g className={styles.stars}>
          {Array.from({ length: 90 }, (_, i) => (
            <circle
              key={i}
              cx={131 + ((i * 47) % 155)}
              cy="0"
              r={i % 13 === 0 ? 21 : i % 6 === 0 ? 10 : 4}
              fill="url(#preview-star)"
              transform={'rotate(' + i * 137.5 + ')'}
            />
          ))}
        </g>
      </svg>
    </div>
  )
}

export function LukasPreview({ lang }: { lang: Lang }) {
  const t = copy[lang]
  const [selected, select] = useState(0)
  const demo = process.env.NEXT_PUBLIC_HAREB_LUKAS_READY === '1'
  return (
    <section
      id="lukas-einblick"
      className={styles.preview}
      aria-labelledby="preview-title"
      data-phase={selected}
    >
      <div className={styles.stage}>
        <Orbit />
        <div className={styles.copy}>
          <p className={styles.label}>{t.label}</p>
          <h2 id="preview-title">L.U.K.A.S.</h2>
          <div className={styles.actions} role="group" aria-label={t.controls}>
            {t.steps.map(([title], i) => {
              const Icon = icons[i]
              return (
                <button
                  type="button"
                  key={title}
                  aria-pressed={i === selected}
                  aria-controls="decision"
                  onClick={() => select(i)}
                >
                  <Icon size={17} aria-hidden />
                  {title}
                </button>
              )
            })}
          </div>
          <div id="decision" aria-live="polite" aria-atomic="true" className={styles.decision}>
            <p key={selected}>{t.steps[selected][1]}</p>
          </div>
          <div className={styles.links}>
            <a href="#lukas" onClick={(e) => handleAnchorClick(e, '#lukas', -80)}>
              {t.explore}
              <ArrowDown size={17} aria-hidden />
            </a>
            <a href="#work" onClick={(e) => handleAnchorClick(e, '#work', -80)}>
              {t.work}
              <ArrowDown size={15} aria-hidden />
            </a>
          </div>
        </div>
      </div>
      <div className={styles.study}>
        <div>
          <p className={styles.label}>{t.labelTest}</p>
          <p className={styles.metric}>
            196<span>/200</span>
          </p>
          <p>{t.score}</p>
        </div>
        <div>
          <p className={styles.result}>{t.result}</p>
          <p>{t.limits}</p>
          <div className={styles.sources}>
            <a href={report + (lang === 'de' ? '.de.md' : '.md')}>
              {t.report}
              <ArrowUpRight size={16} aria-hidden />
            </a>
            {demo && (
              <a href={'https://hareb.digital/' + (lang === 'de' ? '' : lang + '/') + 'lukas/#demo'}>
                {t.demo}
                <ArrowUpRight size={16} aria-hidden />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
