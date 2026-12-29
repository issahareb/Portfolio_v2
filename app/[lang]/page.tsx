import { RetroConsole } from '@/components/retro-console'
import { profiles } from '@/lib/profiles'
import { DEFAULT_LANG, isLang, langUrl, SITE_URL } from '@/lib/i18n'
import { SkipLink } from '@/components/skip-link'

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const language = (await params).lang
  const lang = isLang(language) ? language : DEFAULT_LANG
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: 'Issa Hareb',
        inLanguage: ['de', 'en', 'es'],
        publisher: {
          '@type': 'Person',
          '@id': `${SITE_URL}/#issa-hareb`,
          name: 'Issa Hareb',
          url: langUrl(lang, '/portfolio'),
          sameAs: Object.values(profiles),
          worksFor: { '@id': `${SITE_URL}/#hareb-digital`, '@type': 'Organization', name: 'Hareb Digital', url: 'https://hareb.digital/' },
        },
      }) }} />
      <SkipLink />
      <RetroConsole />
    </>
  )
}
