'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { NameSequence, type NameSequenceHandle } from './name-sequence'
import { ScrubVideo, type ScrubVideoHandle } from './scrub-video'
import { useNearViewport } from './use-near-viewport'
import { followProgress } from '@/lib/lukas-motion'
import { useLanguage } from './language-context'
import intro from './name-sequence.module.css'

gsap.registerPlugin(ScrollTrigger)

/**
 * The name, with the flythrough running behind it.
 *
 * Film and typography are driven by one ScrollTrigger. Keeping one source of
 * truth matters here: the old name animation waited for a separate 50%
 * IntersectionObserver, so jump navigation and short viewports could leave
 * the film and the title in unrelated states. Both now advance and reverse
 * together on every scroll update.
 */
const SRC = '/videos/intro.mp4'
const SRC_MOBILE = '/videos/intro-mobile.mp4'
const POSTER = '/intro/cinematic-poster.jpg'

export function AboutIntro({ hero = false }: { hero?: boolean }) {
  const { lang } = useLanguage()
  const rootRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const positionRef = useRef<HTMLSpanElement>(null)
  const progressRef = useRef(0)
  const videoRef = useRef<ScrubVideoHandle>(null)
  // The film is the largest asset on the site. Mounted with the section it
  // began downloading the moment the page loaded, in parallel with the
  // hero's own footage — two files competing for the connection before the
  // visitor had scrolled a pixel, which is what left the hero on its poster
  // and this film with nothing buffered to seek into. It is fetched when it
  // is nearly in view instead.
  const { ref: filmRef, near: filmNear } = useNearViewport<HTMLDivElement>('400px')
  const nameRef = useRef<NameSequenceHandle>(null)
  const [reduced, setReduced] = useState(false)
  const [filmRequested, setFilmRequested] = useState(false)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(preference.matches)
    update()
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    if (reduced) {
      videoRef.current?.seek(0)
      nameRef.current?.setProgress(1)
      return
    }

    const apply = (progress: number) => {
      videoRef.current?.seek(progress)
      nameRef.current?.setProgress(progress)
      if (positionRef.current) positionRef.current.style.transform = `scaleX(${progress})`
    }

    let current = progressRef.current, target = current
    const trigger = ScrollTrigger.create({
      trigger: root,
      start: 'top top',
      // Both elements use svh. Safari toolbar resizing must not change the
      // film clock by substituting the transient viewport height here.
      end: () => `+=${Math.max(1, root.offsetHeight - (stageRef.current?.offsetHeight ?? root.offsetHeight))}`,
      scrub: true,
      invalidateOnRefresh: true,
      onUpdate: self => { target = self.progress },
      onRefresh: self => { target = self.progress },
    })

    target = trigger.progress
    current = target
    progressRef.current = current
    apply(current)
    const tick = (_time: number, delta: number) => {
      // A visible but stationary hero must not rewrite every letter on every frame.
      if (document.hidden || Math.abs(current - target) < .00005) return
      current = followProgress(current, target, delta / 1000)
      progressRef.current = current
      apply(current)
    }
    gsap.ticker.add(tick)

    // Fonts, decoded posters and the sections above can all settle after the
    // first paint. One refresh on the next frame gives this late section its
    // real document position instead of keeping hydration-time measurements.
    const refreshFrame = window.requestAnimationFrame(() => ScrollTrigger.refresh())

    return () => {
      window.cancelAnimationFrame(refreshFrame)
      gsap.ticker.remove(tick)
      trigger.kill()
    }
  }, [reduced, filmNear, filmRequested])

  // Give the first screen its bandwidth before fetching a scroll-only film.
  // Start on intent, before the first scroll frame, and preserve restored positions.
  useEffect(() => {
    const request = () => setFilmRequested(true)
    if (window.scrollY > 0) request()
    const keyboard = (event: KeyboardEvent) => {
      if (['ArrowDown', 'PageDown', ' ', 'End'].includes(event.key)) request()
    }
    window.addEventListener('wheel', request, { passive: true, once: true })
    window.addEventListener('touchstart', request, { passive: true, once: true })
    window.addEventListener('scroll', request, { passive: true, once: true })
    window.addEventListener('keydown', keyboard)
    return () => {
      window.removeEventListener('wheel', request)
      window.removeEventListener('touchstart', request)
      window.removeEventListener('scroll', request)
      window.removeEventListener('keydown', keyboard)
    }
  }, [])

  return (
    /* Die Hoehe ist die Geschwindigkeit.
     *
     * Der Film ist 7,6 Sekunden lang, und diese Strecke bestimmt, ueber wie
     * viel Scrollen er ablaeuft — 190vh waren auf einem Telefon rund 1600
     * Pixel, also eine einzige Wischbewegung fuer den ganzen Film samt
     * Namenszug. 300vh geben derselben Sequenz gut die Haelfte mehr Weg.
     *
     * Es gibt hier keinen zweiten Regler: Film und Typografie haengen an
     * einem einzigen ScrollTrigger, und `seek(progress)` bekommt den
     * Fortschritt der Strecke. Die Höhe wird schon vor der Hydration per CSS
     * festgelegt, damit direkte Sprungziele bei reduzierter Bewegung stimmen.
     */
    <div id={hero ? 'top' : undefined} data-personal-intro ref={rootRef} className="relative motion-safe:h-[300svh]">
      <div ref={stageRef} data-intro-stage className={`${intro.stage} sticky top-0 flex items-center justify-center overflow-hidden`}>
        <div ref={filmRef} data-intro-film aria-hidden className="absolute inset-0">
          {filmNear && filmRequested && !reduced ? (
            <ScrubVideo
              ref={videoRef}
              src={SRC}
              srcMobile={SRC_MOBILE}
              poster={POSTER}
              priority={hero}
              fit="cover"
              className="h-full w-full opacity-[0.9]"
            />
          ) : (
            // The poster alone until then: same picture, no 29 MB.
            <Image
              fill
              sizes="100vw"
              priority={hero}
              src={POSTER}
              alt="Blick über die Dächer von Essen bei Nacht, ein einzelnes Fenster violett beleuchtet"
              className="h-full w-full object-cover opacity-[0.9]"
            />
          )}
        </div>
        <div aria-hidden className={intro.scrim} />
        <div className="relative z-10 w-full">
          <NameSequence ref={nameRef} hero={hero} />
        </div>
        <div aria-hidden className={intro.playhead}>
          {lang === 'de' ? 'Scrollen' : lang === 'es' ? 'Desplázate' : 'Scroll'}
          <span><span ref={positionRef} /></span>
        </div>
      </div>
    </div>
  )
}
