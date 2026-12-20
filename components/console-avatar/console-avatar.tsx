'use client'

import { Fragment, useEffect, useRef, useState } from 'react'
import { Wave } from './Wave'
import styles from './console-avatar.module.css'

export const portraitUrl = '/issa-pixel-v1.webp'
type Gesture = 'hello' | 'wink' | 'wave'

// The lid uses the portrait's original pixel coordinates. Only one eye closes.
function Wink() {
  return (
    <svg className={styles.wink} viewBox="0 0 1254 1254" focusable="false" aria-hidden="true">
      <g transform="translate(318 475)">
        <g className={styles.lid}>
          <path fill="#adba43" d="M66 128H80V117H96V108H114V100H132V95H184V100H202V106H214V117H226V128H242V155H229V168H210V177H191V183H136V178H109V166H88V156H76V146H66Z"/>
          <path fill="#cddf56" d="M79 134H94V122H111V114H134V108H173V112H194V120H211V130H225V144H198V151H110V145H79Z"/>
          <path fill="#dfee75" d="M116 124H135V118H168V124H185V132H116Z"/>
          <path fill="#899930" d="M88 147H219V157H206V164H184V170H128V165H106V157H88Z"/>
        </g>
        <path className={styles.lash} fill="#102004" d="M64 132H86V138H110V143H136V148H180V143H201V138H219V132H235V146H223V153H206V158H180V163H133V158H105V153H83V147H74V141H64Z"/>
      </g>
    </svg>
  )
}

export function ConsoleAvatar({ paused }: { paused: boolean }) {
  const avatar = useRef<HTMLDivElement>(null)
  const [loaded, setLoaded] = useState(false)
  const [gesture, setGesture] = useState<Gesture | null>(null)

  useEffect(() => {
    const element = avatar.current
    if (!element || !loaded || paused) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    let timer: number
    let next: Gesture = 'hello'

    function play() {
      setGesture(next)
      next = next === 'wink' ? 'wave' : 'wink'
      timer = window.setTimeout(play, 8500 + Math.random() * 4500)
    }
    function sync() {
      window.clearTimeout(timer)
      setGesture(null)
      if (visible && !document.hidden && !reduced.matches) {
        timer = window.setTimeout(play, next === 'hello' ? 480 : 4500)
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.5
      sync()
    }, { threshold: 0.5 })
    observer.observe(element)
    reduced.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    return () => {
      window.clearTimeout(timer)
      observer.disconnect()
      reduced.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [loaded, paused])

  return (
    <div ref={avatar} className={styles.portrait} aria-hidden="true" data-gesture={gesture}>
      <img src={portraitUrl} alt="" width="626" height="626" draggable={false} onLoad={() => setLoaded(true)} />
      {!paused && gesture && (
        <Fragment key={gesture}>
          {gesture !== 'wink' && <Wave />}
          {gesture !== 'wave' && <Wink />}
        </Fragment>
      )}
    </div>
  )
}
