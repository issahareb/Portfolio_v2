import { AffiliatePage } from '@/components/affiliate-page'
import type { Metadata, ResolvingMetadata } from 'next'
import { alternatesFor, HREFLANG, isLang, langUrl } from '@/lib/i18n'

const COPY = {
  "de": [
    "Kunden empfehlen",
    "Mindestens 660,00 € Provision pro erfolgreicher Vermittlung. Je nach Projektart, Umfang und Auftragswert ist eine deutlich höhere Vergütung möglich."
  ],
  "en": [
    "Refer clients",
    "Refer clients to Hareb Digital and earn at least €660 per successful referral. Learn how the referral programme works."
  ],
  "es": [
    "Recomendar clientes",
    "Recomienda clientes a Hareb Digital y gana al menos 660 € por cada recomendación exitosa. Descubre el proceso y las ventajas del programa."
  ]
} as const

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const inherited = await parent
  const value = (await params).lang
  const lang = isLang(value) ? value : 'de'
  const [title, description] = COPY[lang]
  return {
    title,
    description,
    alternates: alternatesFor(lang, '/affiliate'),
    openGraph: { ...inherited.openGraph, title: `${title} | Issa Hareb`, description, url: langUrl(lang, '/affiliate'), type: 'website' },
    twitter: { ...inherited.twitter, card: 'summary_large_image', title: `${title} | Issa Hareb`, description },
  }
}

export default async function AffiliateRoute({ params }: Props) {
  const value = (await params).lang
  const lang = isLang(value) ? value : 'de'
  const [name, description] = COPY[lang]
  const page = {
    '@context': 'https://schema.org', '@type': 'WebPage', name, description,
    url: langUrl(lang, '/affiliate'), inLanguage: HREFLANG[lang],
  }
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(page).replace(/</g, '\\u003c') }} />
    <AffiliatePage />
  </>
}
