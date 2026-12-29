'use client'

import { BubbleMenu, type BubbleItem } from './bubble-menu'
import { useLanguage, useT } from './language-context'
import { LanguageToggle } from './language-toggle'
import styles from './site-navigation.module.css'

const graph = { de: 'Wissensgraph', en: 'Knowledge graph', es: 'Grafo de conocimiento' }

export function SiteNav() {
  const t = useT()
  const { lang } = useLanguage()
  const shortcuts: BubbleItem[] = [
    { label: t.nav.lukas, href: '#lukas-einblick' },
    { label: lang === 'es' ? 'Resultados' : 'Benchmarks', href: '#benchmarks' },
    { label: t.nav.work, href: '#work' },
  ]
  const items: BubbleItem[] = [
    ...shortcuts,
    { label: graph[lang], href: '#lukas' },
    { label: t.nav.about, href: '#about' },
    { label: t.nav.stack, href: '#stack' },
    { label: t.nav.contact, href: '#contact' },
  ]
  return <BubbleMenu
    logo={<>Issa Hareb<span className="text-accent-soft">.</span></>}
    controls={<>
      <nav className={styles.shortcuts} aria-label={lang === 'de' ? 'Direkt zu' : lang === 'es' ? 'Ir a' : 'Jump to'}>
        {shortcuts.map(({ label, href }) => (
          <a href={href} key={href}>{label}</a>
        ))}
      </nav>
      <LanguageToggle inline />
    </>}
    items={items}
    menuAriaLabel={t.nav.openMenu}
    closeAriaLabel={t.nav.closeMenu}
    navAriaLabel={lang === 'de' ? 'Hauptnavigation' : lang === 'es' ? 'Navegación principal' : 'Main navigation'}
  />
}
