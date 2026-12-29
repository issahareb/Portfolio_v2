'use client'

import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { GlassSlot, warmGlass } from '.'

export type MenuLang = 'de' | 'en' | 'es'

const LABELS: Record<MenuLang, string> = { de: 'Deutsch', en: 'English', es: 'Español' }
const ORDER: MenuLang[] = ['de', 'en', 'es']

/**
 * Language switch as a small glass button with a glass menu. Replaces the native <select>,
 * which drew a white system list on a dark site. Opens up from the console footer and down
 * from the header.
 */
export function GlassLanguageMenu({
  value,
  onChange,
  label,
  placement = 'down',
  className = '',
}: {
  value: MenuLang
  onChange: (lang: MenuLang) => void
  /** Accessible name of the button, e.g. "Sprache". */
  label: string
  placement?: 'up' | 'down'
  className?: string
}) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const items = useRef<(HTMLButtonElement | null)[]>([])
  const menuId = useId()

  useEffect(() => {
    if (!open) return
    items.current[Math.max(0, ORDER.indexOf(value))]?.focus()
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [open, value])

  const close = (refocus = true) => {
    setOpen(false)
    if (refocus) button.current?.focus()
  }

  const onMenuKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = items.current.findIndex((item) => item === document.activeElement)
    const move = (to: number) => {
      event.preventDefault()
      items.current[(to + ORDER.length) % ORDER.length]?.focus()
    }
    if (event.key === 'ArrowDown') move(index + 1)
    else if (event.key === 'ArrowUp') move(index - 1)
    else if (event.key === 'Home') move(0)
    else if (event.key === 'End') move(ORDER.length - 1)
    else if (event.key === 'Escape') {
      event.preventDefault()
      close()
    } else if (event.key === 'Tab') close(false)
  }

  return (
    <div ref={root} className={`relative ${className}`} onPointerEnter={warmGlass} onFocusCapture={warmGlass}>
      <button
        ref={button}
        type="button"
        data-glass-host=""
        aria-label={`${label}: ${LABELS[value]}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault()
            setOpen(true)
          }
        }}
        className="lg-button lg-press relative isolate inline-flex min-h-11 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-semibold uppercase tracking-[0.08em]"
      >
        <GlassSlot kind="button" />
        {value}
        <ChevronDown aria-hidden size={14} className={`opacity-70 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div
          id={menuId}
          role="menu"
          aria-label={label}
          data-glass-host=""
          onKeyDown={onMenuKey}
          className={`lg-popup absolute right-0 isolate z-[90] w-44 rounded-2xl p-1.5 ${placement === 'up' ? 'bottom-full mb-2' : 'top-full mt-2'}`}
        >
          <GlassSlot kind="popup" />
          {ORDER.map((lang, i) => (
            <button
              key={lang}
              ref={(node) => {
                items.current[i] = node
              }}
              type="button"
              role="menuitemradio"
              aria-checked={lang === value}
              tabIndex={-1}
              onClick={() => {
                onChange(lang)
                close()
              }}
              className="relative flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-[15px] text-white/85 transition-colors hover:bg-white/10 hover:text-white focus-visible:bg-white/10 focus-visible:text-white focus-visible:outline-none"
            >
              <span className="w-6 text-[11px] font-semibold uppercase tracking-[0.1em] text-white/45">{lang}</span>
              <span className="flex-1">{LABELS[lang]}</span>
              {lang === value && <Check aria-hidden size={16} className="text-[#c1a1e2]" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
