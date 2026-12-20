'use client'

import { useState } from 'react'
import { ArrowDown, ArrowUpRight, CircleCheck, Layers3, RotateCcw } from 'lucide-react'
import type { Lang } from '@/lib/i18n'
import { handleAnchorClick } from '@/lib/scroll-to'
import styles from './lukas-preview.module.css'

import { Constellation } from './lukas-constellation'

const copy = {
  de: {
    label: 'Mein KI-Assistent',
    steps: [
      [
        'Gedächtnis',
        'Ein Lieferant ändert seinen Preis. Ich will wissen, welcher Betrag jetzt gilt und woher er stammt. L.U.K.A.S. verknüpft die neue Angabe mit dem passenden Angebot.',
      ],
      [
        'Freigabe',
        'L.U.K.A.S. kann Preise vergleichen und prüfen, ob sie ins Budget passen. Welche Schritte er selbst erledigen darf und wann er mich fragen muss, lege ich vorher fest.',
      ],
      [
        'Fortsetzen',
        'Ich gebe den Entwurf erst am nächsten Tag frei. L.U.K.A.S. greift den letzten bestätigten Stand auf und setzt die Aufgabe dort fort, wo wir aufgehört haben.',
      ],
    ],
    explore: 'Gedächtnis erkunden',
    work: 'Weitere Projekte',
    tests: 'Tests ansehen',
    demo: 'Demo ausprobieren',
    controls: 'So arbeitet L.U.K.A.S.',
  },
  en: {
    label: 'My AI assistant',
    steps: [
      [
        'Memory',
        'A supplier changes a price. I want to know which price applies now and where it came from. L.U.K.A.S. links the new figure to the right quote.',
      ],
      [
        'Approval',
        'L.U.K.A.S. can compare prices and check them against my budget. I decide in advance what it can do on its own and when it needs to ask me.',
      ],
      [
        'Resume',
        'I approve the draft the next day. L.U.K.A.S. retrieves the last confirmed state and picks up where we left off.',
      ],
    ],
    explore: 'Explore memory',
    work: 'More projects',
    tests: 'See test results',
    demo: 'Try the demo',
    controls: 'How L.U.K.A.S. works',
  },
  es: {
    label: 'Mi asistente de IA',
    steps: [
      [
        'Memoria',
        'Un proveedor cambia un precio. Quiero saber qué importe se aplica ahora y de dónde viene. L.U.K.A.S. vincula el nuevo precio con la oferta correspondiente.',
      ],
      [
        'Permiso',
        'L.U.K.A.S. compara precios y comprueba si se ajustan a mi presupuesto. Yo decido de antemano qué puede hacer por su cuenta y cuándo debe pedirme permiso.',
      ],
      [
        'Reanudar',
        'Apruebo el borrador al día siguiente. L.U.K.A.S. recupera el último estado confirmado y retoma la tarea donde la dejamos.',
      ],
    ],
    explore: 'Explorar la memoria',
    work: 'Más proyectos',
    tests: 'Ver resultados',
    demo: 'Probar la demo',
    controls: 'Cómo funciona L.U.K.A.S.',
  },
}

const icons = [Layers3, CircleCheck, RotateCcw]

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
        <Constellation lang={lang} phase={selected} />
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
            <a href="#benchmarks" onClick={(e) => handleAnchorClick(e, '#benchmarks', -80)}>
              {t.tests}
              <ArrowDown size={15} aria-hidden />
            </a>
            {demo && (
              <a href={'https://hareb.digital/' + (lang === 'de' ? '' : lang + '/') + 'lukas/#demo'}>
                {t.demo}
                <ArrowUpRight size={16} aria-hidden />
              </a>
            )}
            <a href="#work" onClick={(e) => handleAnchorClick(e, '#work', -80)}>
              {t.work}
              <ArrowDown size={15} aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
