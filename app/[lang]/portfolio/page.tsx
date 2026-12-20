import type { Metadata, ResolvingMetadata } from 'next'
import { alternatesFor, isLang, DEFAULT_LANG } from '@/lib/i18n'
import { profileGraph } from '@/lib/profile-graph'
import { SiteNav } from '@/components/site-nav'
import { SkipLink } from '@/components/skip-link'
import { TopScrim } from '@/components/top-scrim'
import { LukasVoiceWidget } from '@/components/lukas-voice-widget'
import { PerfProbe } from '@/components/perf-probe'
import { AmbientBackground } from '@/components/ambient-background'
import { AboutIntro } from '@/components/about-intro'
import { Benchmarks } from '@/components/lukas-benchmarks'
import { LukasPreview } from '@/components/lukas-preview'
import { LukasOverview } from '@/components/lukas-overview'
import { BrainDataProvider } from '@/components/lukas-memory/provider'
import styles from '@/components/portfolio.module.css'
import { Lukas } from '@/components/lukas'
import { LukasPhone } from '@/components/lukas-phone'
import { Projects } from '@/components/projects'
import { About } from '@/components/about'
import { TechStack } from '@/components/tech-stack'
import { Contact } from '@/components/contact'
import { SiteFooter } from '@/components/site-footer'
import { EntityBridge } from '@/components/entity-bridge'
import './portfolio-sections.css'

const copy = {
  de: { title: 'L.U.K.A.S. und meine Projekte', description: 'Ich bin Issa Hareb, Entwickler von L.U.K.A.S. und Gründer von Hareb Digital. Erkunde das Gedächtnis meines KI-Assistenten und meine Projekte für Taxi B&B und TENSA.' },
  en: { title: 'L.U.K.A.S. and my projects', description: 'I’m Issa Hareb, developer of L.U.K.A.S. and founder of Hareb Digital. Explore how the assistant remembers information and see my work for Taxi B&B and TENSA.' },
  es: { title: 'L.U.K.A.S. y mis proyectos', description: 'Soy Issa Hareb, creador de L.U.K.A.S. y fundador de Hareb Digital. Explora la memoria de mi asistente de IA y mis proyectos para Taxi B&B y TENSA.' },
}

export async function generateMetadata(
  { params }: { params: Promise<{ lang: string }> },
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const value = (await params).lang
  const lang = isLang(value) ? value : DEFAULT_LANG
  const { title, description } = copy[lang]
  const inherited = await parent
  return {
    title, description,
    twitter: { ...inherited.twitter, card: 'summary_large_image', title, description },
    alternates: alternatesFor(lang, '/portfolio'),
    openGraph: { ...inherited.openGraph, title, description, url: alternatesFor(lang, '/portfolio').canonical },
  }
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const value = (await params).lang
  const lang = isLang(value) ? value : DEFAULT_LANG
  const { title, description } = copy[lang]
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileGraph(lang, title, description)).replace(/</g, '\\u003c') }} />
      <AmbientBackground />
      <SkipLink />
      {/* Measures what this device can actually paint and, if it cannot keep
          up, takes the expensive layers off (lib/perf-tier.ts). */}
      <PerfProbe />
      <SiteNav />
      <LukasVoiceWidget />
      <main
        id="main-content"
        tabIndex={-1}
        className={`${styles.site} relative outline-none`}
      >
        <noscript>
          <style>{`
          [data-reveal],[data-wortmaske] > * { opacity:1!important;transform:none!important;filter:none!important; }
          #top { height:auto!important; } [data-hero="stage"] { position:relative!important; }
          #top * { opacity:1!important; } [data-name-word],[data-name-letter] { transform:none!important;filter:none!important; }
          .${styles.personalName} > p { grid-area:auto!important; } .${styles.personalName} > h1 { grid-area:auto!important; }
          .${styles.story} { height:auto!important; }
          .${styles.storyStage} { position:relative!important;height:auto!important;padding:64px 24px; }
          .${styles.storyBrain} { position:relative!important;height:340px; }
          .${styles.storyLabel} { position:relative!important;top:auto!important;left:auto!important;margin:24px 0; }
          .${styles.storyCopy} { position:relative!important;padding:0!important; }
          .${styles.storyScrim},.${styles.storyProgress},.${styles.exploreButton} { display:none!important; }
          [data-story-title],[data-story-beat],[data-story-closing] { position:relative!important;left:auto!important;top:auto!important;bottom:auto!important;opacity:1!important;visibility:visible!important;transform:none!important;width:auto!important;margin:0 0 40px!important; }
        `}</style>
        </noscript>
        <TopScrim />
        <AboutIntro hero />
        <LukasPreview lang={lang} />
        <Benchmarks lang={lang} />
        <Projects />
        <BrainDataProvider>
          <LukasOverview />
          <Lukas />
        </BrainDataProvider>
        <LukasPhone lang={lang} />
        <About />
        <TechStack />
        <Contact />
        <EntityBridge lang={lang} />
        <SiteFooter portfolio />
      </main>
    </>
  )
}
