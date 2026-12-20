'use client'

import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { useLanguage } from './language-context'
import { Reveal } from './anim'
import styles from './creative-skills.module.css'

const copy = {
  de: {
    label: 'Design · Motion · Code',
    title: 'Kreativ im Kopf. Präzise in der Umsetzung.',
    intro:
      'Ich bin Webdesigner und Entwickler. Ich gestalte den Look, bringe Ideen in Bewegung und programmiere die Anwendung dahinter.',
    skills: [
      [
        'Webdesign & UI/UX',
        'Websites mit Charakter. Klare Gestaltung, durchdachte Interaktionen und ein Erlebnis, das auf jedem Bildschirm funktioniert.',
        'Von der Idee zum Interface',
      ],
      [
        'Visuelle Gestaltung',
        'Aus Bildern, Farben und Typografie entsteht eine eigene visuelle Sprache. Ich gestalte Kompositionen, die Aufmerksamkeit wecken und im Kopf bleiben.',
        'Komposition · Bildwelten · Identität',
      ],
      [
        'Motion Design',
        'Ich bringe Gestaltung in Bewegung. Mit Rhythmus, Übergängen und visuellen Geschichten, die eine Idee spürbar machen.',
        'Bewegung mit Ausdruck',
      ],
      [
        '3D & interaktive Erlebnisse',
        'Räumliche Welten, lebendige Oberflächen und individuelle Anwendungen. Ich verbinde kreative Gestaltung mit technischer Umsetzung.',
        'Tiefe · Interaktion · Entwicklung',
      ],
    ],
    tools:
      'Zu meinen Werkzeugen gehören unter anderem Adobe Photoshop, After Effects und Blender. Welche ich nutze, entscheidet die Idee.',
    closing: 'Vom ersten visuellen Konzept bis zur funktionierenden Website.',
  },
  en: {
    label: 'Design · Motion · Code',
    title: 'Creative thinking. Precise execution.',
    intro:
      'I am a web designer and developer. I shape the visual identity, bring ideas into motion and build the application behind it.',
    skills: [
      [
        'Web design & UI/UX',
        'Websites with character. Clear design, thoughtful interactions and an experience that works on every screen.',
        'From idea to interface',
      ],
      [
        'Visual design',
        'Images, colour and typography become a distinctive visual language. I create compositions that capture attention and stay in your mind.',
        'Composition · Imagery · Identity',
      ],
      [
        'Motion design',
        'I bring design to life through rhythm, transitions and visual stories that make an idea tangible.',
        'Movement with expression',
      ],
      [
        '3D & interactive experiences',
        'Spatial worlds, lively interfaces and individual applications. I connect creative design with technical execution.',
        'Depth · Interaction · Development',
      ],
    ],
    tools:
      'My tools include Adobe Photoshop, After Effects and Blender. The idea determines which ones I use.',
    closing: 'From the first visual concept to a working website.',
  },
  es: {
    label: 'Diseño · Motion · Código',
    title: 'Ideas creativas. Ejecución precisa.',
    intro:
      'Soy diseñador y desarrollador web. Doy forma a la identidad visual, animo las ideas y programo la aplicación.',
    skills: [
      [
        'Diseño web y UI/UX',
        'Webs con carácter. Diseño claro, interacciones cuidadas y una experiencia que funciona en cada pantalla.',
        'De la idea a la interfaz',
      ],
      [
        'Diseño visual',
        'Imágenes, colores y tipografía crean un lenguaje visual propio. Diseño composiciones que llaman la atención y dejan huella.',
        'Composición · Imágenes · Identidad',
      ],
      [
        'Motion design',
        'Doy movimiento al diseño con ritmo, transiciones e historias visuales que hacen tangible una idea.',
        'Movimiento con expresión',
      ],
      [
        '3D y experiencias interactivas',
        'Mundos espaciales, interfaces vivas y aplicaciones a medida. Uno la creatividad con la ejecución técnica.',
        'Profundidad · Interacción · Desarrollo',
      ],
    ],
    tools:
      'Trabajo, entre otras herramientas, con Adobe Photoshop, After Effects y Blender. La idea determina cuáles utilizo.',
    closing: 'Del primer concepto visual a una web funcional.',
  },
}

function SkillVisual({ index }: { index: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const c = canvas.getContext('2d')
    if (!c) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let draw: (typeof import('./skill-scenes').studies)[number] | undefined
    let disposed = false,
      inView = false,
      requested = false,
      frame = 0,
      last = 0
    let phase = 0.74,
      tilt = 0,
      target = 0,
      speed = 0,
      y = window.scrollY

    const paint = () => {
      if (!draw) return
      const scale = Math.min(canvas.width / 400, canvas.height / 250)
      c.clearRect(0, 0, canvas.width, canvas.height)
      c.save()
      c.translate(canvas.width / 2, canvas.height / 2)
      c.scale(scale, scale)
      draw(c, phase, tilt)
      c.restore()
    }
    const resize = () => {
      const dpr = Math.min(devicePixelRatio, 2)
      canvas.width = Math.round(canvas.clientWidth * dpr)
      canvas.height = Math.round(canvas.clientHeight * dpr)
      paint()
    }
    const tick = (now: number) => {
      if (now - last >= 1000 / 40) {
        const dt = Math.min(0.075, (now - last) / 1000)
        last = now
        speed *= Math.exp(-3.1 * dt)
        phase += dt * (1 + speed * 2.7)
        tilt += (target - tilt) * (1 - Math.exp(-5 * dt))
        paint()
      }
      frame = requestAnimationFrame(tick)
    }
    const sync = () => {
      cancelAnimationFrame(frame)
      y = window.scrollY
      if (!draw || !inView || document.hidden) return
      if (reduced.matches) paint()
      else frame = requestAnimationFrame(tick)
    }
    const enter = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      if (inView && !requested) {
        requested = true
        import('./skill-scenes')
          .then(({ studies }) => {
            if (disposed) return
            draw = studies[index]
            resize()
            sync()
          })
          .catch(() => {
            requested = false
          })
      }
      sync()
    })
    const scroll = () => {
      if (!inView || reduced.matches) return
      speed = Math.min(1, speed + Math.abs(window.scrollY - y) / 220)
      y = window.scrollY
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || reduced.matches) return
      target = (e.offsetX / canvas.clientWidth) * 2 - 1
    }
    const leave = () => {
      target = 0
    }
    const size = new ResizeObserver(resize)
    size.observe(canvas)
    enter.observe(canvas)
    document.addEventListener('visibilitychange', sync)
    reduced.addEventListener('change', sync)
    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerleave', leave)
    window.addEventListener('scroll', scroll, { passive: true })
    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      enter.disconnect()
      size.disconnect()
      document.removeEventListener('visibilitychange', sync)
      reduced.removeEventListener('change', sync)
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerleave', leave)
      window.removeEventListener('scroll', scroll)
    }
  }, [index])
  return (
    <div className={styles.visual} aria-hidden="true">
      <canvas ref={ref} />
      <span className={styles.number}>0{index + 1}</span>
    </div>
  )
}
function SkillCard({ skill, index }: { skill: string[]; index: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.article
      className={styles.card}
      data-reveal
      initial={reduce ? false : { opacity: 0, y: 64, rotateX: 8, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      <SkillVisual index={index} />
      <div className={styles.cardCopy}>
        <span className={styles.caption}>{skill[2]}</span>
        <h3>{skill[0]}</h3>
        <p>{skill[1]}</p>
      </div>
    </motion.article>
  )
}
export function CreativeSkills() {
  const { lang } = useLanguage()
  const t = copy[lang]
  return (
    <section id="creative-skills" className={styles.section} aria-labelledby="creative-heading">
      <Reveal className={styles.intro}>
        <p className={styles.label}>{t.label}</p>
        <h2 id="creative-heading">{t.title}</h2>
        <p>{t.intro}</p>
      </Reveal>
      <div className={styles.grid}>
        {t.skills.map((skill, i) => (
          <SkillCard key={i} skill={skill} index={i} />
        ))}
      </div>
      <p className={styles.tools}>{t.tools}</p>
      <p className={styles.closing}>{t.closing}</p>
    </section>
  )
}
