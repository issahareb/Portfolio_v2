'use client'

import { useState } from 'react'
import { ArrowDown, ArrowUpRight, CircleCheck, Layers3, RotateCcw } from 'lucide-react'
import type { Lang } from '@/lib/i18n'
import { handleAnchorClick } from '@/lib/scroll-to'
import styles from './lukas-preview.module.css'

import { Constellation } from './lukas-constellation'

const copy = {
  de: {
    label: 'Mein KI-Agent',
    lead: 'Ich entwickle einen KI-Agenten, dem ich Arbeit anvertrauen kann.',
    steps: [
      [
        'Gedächtnis',
        'Ändert ein Lieferant seinen Preis, merkt sich L.U.K.A.S. den neuen Betrag. Ich kann direkt im Angebot nachsehen, woher die Zahl stammt.',
      ],
      [
        'Freigabe',
        'Der Vergleich läuft selbstständig. Ich bestimme das Budget und entscheide, ob aus dem Entwurf eine Bestellung wird.',
      ],
      [
        'Fortsetzen',
        'Auch wenn ich erst morgen antworte, kann L.U.K.A.S. mit dem geprüften Angebot weiterarbeiten. Ich muss den Auftrag nicht neu erklären.',
      ],
    ],
    explore: 'Gedächtnis erkunden',
    work: 'Weitere Projekte',
    tests: 'Tests ansehen',
    demo: 'Demo ausprobieren',
    controls: 'So arbeitet L.U.K.A.S.',
  },
  en: {
    label: 'My AI agent',
    lead: 'I’m building an AI agent I can trust with real work.',
    steps: [
      [
        'Memory',
        'When a supplier changes a price, L.U.K.A.S. remembers the new figure. I can check the original quote to see where it came from.',
      ],
      [
        'Approval',
        'It compares quotes on its own. I set the budget and decide whether the draft becomes an order.',
      ],
      [
        'Resume',
        'If I reply tomorrow, L.U.K.A.S. can pick up from the quote we reviewed. I don’t have to explain the task again.',
      ],
    ],
    explore: 'Explore memory',
    work: 'More projects',
    tests: 'See test results',
    demo: 'Try the demo',
    controls: 'How L.U.K.A.S. works',
  },
  es: {
    label: 'Mi agente de IA',
    lead: 'Desarrollo un agente de IA al que puedo confiar mi trabajo.',
    steps: [
      [
        'Memoria',
        'Cuando cambia un precio, L.U.K.A.S. recuerda el nuevo importe. Puedo consultar la oferta original para comprobar el dato.',
      ],
      [
        'Permiso',
        'Compara las ofertas por su cuenta. Yo fijo el presupuesto y decido si el borrador se convierte en un pedido.',
      ],
      [
        'Reanudar',
        'Si contesto mañana, L.U.K.A.S. puede retomar la oferta revisada. No tengo que volver a explicar el encargo.',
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
          <h2 id="preview-title">
            L.U.K.A.S<span>.</span>
          </h2>
          <p className={styles.lead}>{t.lead}</p>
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
          </div>
        </div>
      </div>
      <div className={styles.more}>
        <a href="#lukas" onClick={(e) => handleAnchorClick(e, '#lukas', -80)}>
          {t.explore}
          <ArrowDown size={17} aria-hidden />
        </a>
        <a href="#work" onClick={(e) => handleAnchorClick(e, '#work', -80)}>
          {t.work}
          <ArrowDown size={15} aria-hidden />
        </a>
      </div>
    </section>
  )
}
