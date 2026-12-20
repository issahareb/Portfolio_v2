'use client'

import Link from 'next/link'
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react'
import { Reveal } from './anim'
import { useT, useLanguage } from './language-context'
import styles from './portfolio.module.css'

const CONTACT_PATHS = {
  de: {
    project: 'Kundenprojekt',
    projectText: 'Du brauchst eine Website, einen Shop oder eine eigene Anwendung? Beschreibe mir bei Hareb Digital, was du vorhast.',
    projectLink: 'Projekt anfragen',
    integration: 'Technische Zusammenarbeit',
    integrationText: 'Du willst L.U.K.A.S. in deine Plattform einbinden? Nenne mir das System und den Ablauf, den wir gemeinsam testen könnten.',
    integrationLink: 'Integration besprechen',
    web: 'Webdesign & Entwicklung',
    apps: 'Individuelle Webanwendungen',
  },
  en: {
    project: 'Client project',
    projectText: 'Need a website, an online store or a custom application? Tell me about your project through my agency, Hareb Digital.',
    projectLink: 'Start a project',
    integration: 'Technical collaboration',
    integrationText: 'Want to integrate L.U.K.A.S. into your platform? Tell me which system you use and what workflow we could test together.',
    integrationLink: 'Discuss an integration',
    web: 'Web design & development',
    apps: 'Custom web applications (German)',
  },
  es: {
    project: 'Proyecto para tu empresa',
    projectText: '¿Necesitas una web, una tienda en línea o una aplicación a medida? Cuéntame tu idea a través de mi agencia, Hareb Digital.',
    projectLink: 'Consultar un proyecto',
    integration: 'Colaboración técnica',
    integrationText: '¿Quieres integrar L.U.K.A.S. en tu plataforma? Dime qué sistema usas y qué proceso podríamos probar juntos.',
    integrationLink: 'Hablar de una integración',
    web: 'Diseño y desarrollo web',
    apps: 'Aplicaciones web a medida (alemán)',
  },
} as const

export function Contact() {
  const t = useT()
  const { lang } = useLanguage()
  const copy = CONTACT_PATHS[lang]
  const studioUrl = `https://hareb.digital/${lang === 'de' ? '' : `${lang}/`}`
  const projectUrl = `${studioUrl}kontakt/`
  const integrationUrl = process.env.NEXT_PUBLIC_HAREB_LUKAS_READY === '1'
    ? `${projectUrl}?leistung=technologie`
    : projectUrl
  const topics = [
    { title: copy.project, text: copy.projectText, action: copy.projectLink, url: projectUrl },
    { title: copy.integration, text: copy.integrationText, action: copy.integrationLink, url: integrationUrl },
  ]
  const details = [
    {
      icon: Mail,
      label: t.contact.emailLabel,
      value: 'kontakt@hareb.digital',
      href: 'mailto:kontakt@hareb.digital',
    },
    {
      icon: Phone,
      label: t.contact.phoneLabel,
      value: '+49 201 85393123',
      href: 'tel:+4920185393123',
    },
    {
      icon: MapPin,
      label: t.contact.locationLabel,
      value: t.contact.locationValue,
      href: null,
    },
  ]

  return (
    <section id="contact" className="relative overflow-hidden px-6 py-32 sm:py-40">

      <div className="relative z-10 mx-auto max-w-6xl">
        <Reveal className={styles.sectionIntro}><p className={styles.eyebrow}>{t.contact.kicker}</p><h2>{t.contact.heading}</h2><p>{t.contact.subtitle}</p></Reveal>

        <Reveal delay={0.1}>
          <div className="mb-10 rounded-3xl border border-purple/20 bg-white/[0.03] p-6 sm:p-8">
            <div className="grid divide-y divide-white/10 md:grid-cols-2 md:divide-x md:divide-y-0">
              {topics.map(topic => (
                <div key={topic.title} className="flex flex-col items-start first:pb-6 last:pt-6 md:first:pr-8 md:first:pb-0 md:last:pt-0 md:last:pl-8">
                  <h3 className="text-xl font-medium tracking-tight sm:text-2xl">{topic.title}</h3>
                  <p className="mt-3 mb-4 max-w-[46ch] text-base leading-relaxed text-foreground/75">{topic.text}</p>
                  <a href={topic.url} className={`mt-auto ${styles.contactAction}`}>
                    {topic.action}<ArrowUpRight size={22} className="shrink-0" aria-hidden />
                  </a>
                </div>
              ))}
            </div>
            <ul className={`${styles.projectLinks} border-t border-white/10 pt-3`}>
              <li><a href={`${studioUrl}leistungen/neue-website/`}>{copy.web}</a></li>
              <li><a href="https://hareb.digital/leistungen/webanwendungen/" hrefLang="de">{copy.apps}</a></li>
              {lang === 'de' && <li><Link href="/anfrage">Anfrageformular im Portfolio</Link></li>}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <dl className="grid gap-x-8 gap-y-8 border-y border-white/10 py-10 md:grid-cols-[1.3fr_1fr_1fr]">
            {details.map((detail) => (
              <div key={detail.label} className="text-left">
                <dt className="flex items-center justify-start gap-2 text-[14px] font-medium tracking-tight text-foreground/70 sm:justify-start">
                  <detail.icon className="h-3.5 w-3.5 text-blue/70" aria-hidden />
                  {detail.label}
                </dt>
                <dd className="mt-3">
                  {detail.href ? (
                    <a
                      href={detail.href}
                      className="inline-block text-lg font-medium tracking-tight text-foreground underline decoration-blue/40 decoration-1 underline-offset-[6px] transition-colors hover:decoration-blue focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue sm:text-xl"
                    >
                      {detail.value}
                    </a>
                  ) : (
                    <span className="text-[19px] font-medium tracking-tight text-foreground/80 sm:text-xl">
                      {detail.value}
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.28}>
          <div className="mt-8 flex justify-start">
            <a
              href={`mailto:kontakt@hareb.digital?subject=${encodeURIComponent(t.contact.ctaSubject)}`}
              className={styles.contactAction}
            >
              {t.contact.cta}
              <ArrowUpRight size={22} aria-hidden />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
