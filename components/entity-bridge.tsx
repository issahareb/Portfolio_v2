import type { Lang } from '@/lib/i18n'

import { profiles } from '@/lib/profiles'

const HAREB_DIGITAL_URL = 'https://hareb.digital/'

export function EntityBridge({ lang = 'de' }: { lang?: Lang }) {
  const copy = {
    de: {
      label: 'Issa Hareb, Hareb Digital und Social Media',
      founder: 'Issa Hareb ist Entwickler von L.U.K.A.S. und Gründer von',
      social: 'Social Media von Issa Hareb',
    },
    en: {
      label: 'Issa Hareb, Hareb Digital and social media',
      founder: 'Issa Hareb is the developer of L.U.K.A.S. and founder of',
      social: 'Issa Hareb on social media',
    },
    es: {
      label: 'Issa Hareb, Hareb Digital y redes sociales',
      founder: 'Issa Hareb es el creador de L.U.K.A.S. y fundador de',
      social: 'Redes sociales de Issa Hareb',
    },
  }[lang]
  const agencyUrl = lang === 'de' ? HAREB_DIGITAL_URL : `${HAREB_DIGITAL_URL}${lang}/`

  return (
    <section
      aria-label={copy.label}
      className="relative border-t border-white/5 px-6 py-7"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center text-[13px] leading-relaxed text-foreground/60 sm:flex-row sm:text-left">
        <p>
          {copy.founder}{' '}
          <a
            href={agencyUrl}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-foreground/80 underline decoration-white/20 underline-offset-4 transition-colors hover:text-foreground hover:decoration-white/50"
          >
            Hareb Digital
          </a>
          .
        </p>

        <nav
          aria-label={copy.social}
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:justify-end"
        >
          <a
            href={profiles.instagram}
            target="_blank"
            rel="me noreferrer"
            className="underline decoration-white/20 underline-offset-4 transition-colors hover:text-foreground hover:decoration-white/50"
          >
            Instagram @issa3701__
          </a>
          <a
            href={profiles.tiktok}
            target="_blank"
            rel="me noreferrer"
            className="underline decoration-white/20 underline-offset-4 transition-colors hover:text-foreground hover:decoration-white/50"
          >
            TikTok @issa3701
          </a>
        </nav>
      </div>
    </section>
  )
}
