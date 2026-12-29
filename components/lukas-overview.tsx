'use client'

import { useCallback, useMemo, useRef, useState } from 'react'
import { ArrowDown, Minus, Pause, Play, Plus, RotateCcw } from 'lucide-react'
import { Reveal } from './anim'
import { useLanguage } from './language-context'
import { EDITORIAL } from '@/lib/portfolio-editorial'
import { BEREICHE, bereich } from './lukas-memory/modell'
import { REGION_NAMES, regionIds } from './lukas-memory/regions'
import { useBrainData } from './lukas-memory/provider'
import { DashboardBrainCanvas } from './lukas-memory/canvas'
import type { Szene } from './lukas-memory/szene'
import { handleAnchorClick } from '@/lib/scroll-to'
import styles from './portfolio.module.css'
import { PortfolioVideo } from './portfolio-video'

export function LukasOverview() {
  const { lang } = useLanguage()
  const t = EDITORIAL[lang].brain
  const { graph, status } = useBrainData()
  const representatives = useMemo(() => graph ? regionIds(graph) : [], [graph])
  const [selected, setSelected] = useState<string | null>(null)
  const [ready, setReady] = useState(false)
  const [motion, setMotion] = useState(true)
  const scene = useRef<Szene | null>(null)
  const onReady = useCallback((value: Szene | null) => { scene.current = value; setReady(!!value) }, [])
  const index = selected ? bereich(graph?.knoten.find(n => n.id === selected)?.art ?? 'erinnerung') : -1
  return (
    <section id="lukas" className={styles.brainSection} aria-labelledby="brain-heading">
      <Reveal className={`portfolio-intro ${styles.sectionIntro}`}>
        <p className={styles.eyebrow}>{t.label}</p>
        <h2 id="brain-heading">{t.title}</h2><p>{t.intro}</p>
      </Reveal>
      <Reveal y={24} className={styles.brainExhibit}>
        <div className={`portfolio-tools ${styles.brainToolbar}`}>
          <span className={styles.sampleLabel}>{t.sample}</span>
          <fieldset className={styles.brainActions} disabled={!ready}>
            <button type="button" aria-label={t.closer} onClick={() => scene.current?.zoom(0.8)}><Plus size={17} /></button>
            <button type="button" aria-label={t.farther} onClick={() => scene.current?.zoom(1.25)}><Minus size={17} /></button>
            <button type="button" aria-label={t.reset} onClick={() => { setSelected(null); scene.current?.fokus(null) }}><RotateCcw size={17} /></button>
            <button type="button" aria-label={motion ? t.pause : t.play} aria-pressed={motion} onClick={() => setMotion(value => !value)}>{motion ? <Pause size={17} /> : <Play size={17} />}</button>
          </fieldset>
        </div>
        <div className={styles.brainStage} data-lenis-prevent data-brain-interactive>
          <DashboardBrainCanvas selected={selected} interactive motion={motion} onSelect={setSelected} onReady={onReady} />
        </div>
        <div className={`portfolio-legend ${styles.brainLegend}`} aria-label={t.hint}>
          {REGION_NAMES[lang].map((name, i) => <button key={name} type="button" aria-pressed={index === i} disabled={status !== 'ready' || !representatives[i]} onClick={() => setSelected(index === i ? null : representatives[i])}><span style={{ background: BEREICHE[i].farbe }} aria-hidden />{name}</button>)}
        </div>
        <div className={`portfolio-context ${styles.brainContext}`}>
          <p aria-live="polite">{index < 0 ? t.hint : t.regions[index]}</p>
          <p className={styles.brainPrivacy} style={{ marginInline: 'auto' }}>{t.privacy}</p>
        </div>
      </Reveal>
      {/* Keep the anchor at the same height while the recording fades in. */}
      <Reveal y={0} className={`portfolio-demo ${styles.lukasDemo}`}>
        <figure className={styles.mobileRecording} id="lukas-dashboard">
          <div className={styles.phoneScreen}><PortfolioVideo src="/videos/lukas-overview-v2.mp4" poster="/videos/lukas-overview-v2.webp" width={780} height={1624} controlsBelow label={t.videoTitle} /></div>
          <figcaption>{t.videoCaption}</figcaption>
        </figure>
        <div className={styles.demoCopy}><p className={styles.eyebrow}>{t.videoLabel}</p><h3>{t.videoTitle}</h3><p>{t.videoBody}</p></div>
      </Reveal>
      <a className={styles.textLink} href="#lukas-story" onClick={e => handleAnchorClick(e, '#lukas-story', -90)}>{t.storyLink}<ArrowDown size={17} aria-hidden /></a>
    </section>
  )
}
