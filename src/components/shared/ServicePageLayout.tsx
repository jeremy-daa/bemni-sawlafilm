import Link from 'next/link'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { PremiumImage } from '@/components/ui/PremiumImage'
import { SITE } from '@/lib/constants'
import { JsonLd } from '@/components/seo/JsonLd'
import { serviceSchema } from '@/lib/schema'
import { ViewfinderFrame } from '@/components/ui/ViewfinderFrame'
import { CtaPhoto } from '@/components/ui/CtaPhoto'
import { SERVICE_VISUALS, type LayoutImage, type ServiceAside } from '@/lib/pageVisuals'

interface RelatedService {
  label: string
  href: string
}

interface FaqItem {
  q: string
  a: string
}

export type { LayoutImage, ServiceAside } from '@/lib/pageVisuals'

interface ServicePageLayoutProps {
  /** SEO */
  slug: string
  /** Hero */
  eyebrow?: string
  h1: string
  subhead: string
  heroBody: React.ReactNode
  heroImageRecord?: any // Used for the cinematic background
  trustLine?: string
  primaryCta?: string
  primaryCtaHref?: string
  /** Optional coloured callout below hero */
  heroCautionTitle?: string
  heroCaution?: string
  /** Quick summary — 3–5 short bullets */
  summaryItems: string[]
  /** Main content sections — alternating light/warm */
  sections: {
    heading: string
    content: React.ReactNode
  }[]
  /** What we need from you — checklist */
  whatWeNeed?: string[]
  /** Related services */
  related?: RelatedService[]
  /** Articles that go deeper on this service (shown under related services) */
  reading?: RelatedService[]
  /** FAQs */
  faqs?: FaqItem[]
  /** Final CTA */
  ctaHeading: string
  ctaBody: string
  ctaButtonLabel?: string
  /** Optional: framed photo beside the hero text (replaces the dimmed background photo) */
  heroVisual?: LayoutImage
  /** Optional: sticky sidebar with photo, credit, checklist and contact */
  aside?: ServiceAside
  /** Optional: photo on the right of the closing band */
  ctaVisual?: LayoutImage
}

export function ServicePageLayout({
  slug,
  eyebrow = 'Film fixer services',
  h1,
  subhead,
  heroBody,
  heroImageRecord,
  trustLine,
  primaryCta = 'Request a Fixer / Get a Quote',
  primaryCtaHref = '/request-a-quote',
  heroCautionTitle,
  heroCaution,
  summaryItems,
  sections,
  whatWeNeed,
  related,
  reading,
  faqs,
  ctaHeading,
  ctaBody,
  ctaButtonLabel = 'Request a Fixer / Get a Quote',
  heroVisual: heroVisualProp,
  aside: asideProp,
  ctaVisual: ctaVisualProp,
}: ServicePageLayoutProps) {
  // Photos, credit and checklist come from src/lib/pageVisuals.ts unless a page passes its own
  const visuals = SERVICE_VISUALS[slug] ?? {}
  const heroVisual = heroVisualProp ?? visuals.heroVisual
  const aside = asideProp ?? visuals.aside
  const ctaVisual = ctaVisualProp ?? visuals.ctaVisual
  return (
    <div className="min-h-screen">
      <JsonLd
        id={`${slug}-service-schema`}
        data={serviceSchema({
          slug,
          name: h1,
          description: subhead,
          summaryItems,
          related,
          faqs,
        })}
      />

      {/* ── HERO ─────────────────────────────────────────── */}
      <div className="bg-ink pt-[80px] pb-16 relative overflow-hidden">
        {heroImageRecord && !heroVisual ? (
          <div className="absolute inset-0 z-0">
            <PremiumImage
              assets={heroImageRecord.assets}
              altText={heroImageRecord.altDescription || heroImageRecord.seoDescription || heroImageRecord.altText}
              dominantColor={heroImageRecord.dominantColors[0]}
              className="w-full h-full object-cover"
              useFullResolution={true}
              sizes="100vw"
              priority={true}
            />
            <div className="absolute inset-0 bg-ink/85 lg:bg-transparent lg:bg-gradient-to-r lg:from-ink lg:via-ink/80 lg:to-ink/30 backdrop-saturate-[1.1]" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
          </div>
        ) : (
          <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.025) 1px,transparent 1px)', backgroundSize: '48px 48px' }} aria-hidden="true" />
        )}
        <div className="absolute top-1/2 left-[-120px] -translate-y-1/2 w-[420px] h-[420px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle,rgba(211,176,58,0.07) 0%,transparent 70%)' }} aria-hidden="true" />

        <div className="relative z-10 max-w-[1240px] mx-auto px-[clamp(20px,4vw,48px)]">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-[10px] text-white/30 uppercase tracking-[0.1em]">
              <li><Link href="/" className="hover:text-white/60 transition-colors">Home</Link></li>
              <li aria-hidden="true" className="text-white/15">›</li>
              <li><Link href="/ethiopia-film-fixer-services" className="hover:text-white/60 transition-colors">Services</Link></li>
              <li aria-hidden="true" className="text-white/15">›</li>
              <li className="text-white/50">{h1}</li>
            </ol>
          </nav>

          <div className={heroVisual ? 'grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_440px] gap-10 xl:gap-16 items-center' : ''}>
          <div className="max-w-[680px]">
            <Eyebrow className="mb-4">{eyebrow}</Eyebrow>
            <h1 className="font-serif font-light text-white leading-[1.08] tracking-[-0.02em] mb-4" style={{ fontSize: 'clamp(32px,4.5vw,54px)' }}>
              {h1}
            </h1>
            <p className="text-[15px] font-light text-white/60 leading-[1.75] mb-6 italic">{subhead}</p>
            <div className="text-[14px] font-light text-white/55 leading-[1.8] mb-7 space-y-3">
              {heroBody}
            </div>
            {trustLine && (
              <p className="text-[11px] font-light text-white/30 italic mb-7 border-l-2 border-ember/40 pl-3">{trustLine}</p>
            )}
            <div className="flex flex-wrap gap-3">
              <Link href={primaryCtaHref} className="inline-flex items-center gap-2 bg-ember text-ink text-[11px] font-medium tracking-[0.08em] uppercase px-6 py-3 rounded-[2px] hover:bg-ember-glow transition-all duration-200 hover:-translate-y-px">
                {primaryCta}
              </Link>
              <a href={`https://wa.me/${SITE.whatsapp1Raw}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-transparent text-white/70 border border-white/20 text-[11px] font-medium tracking-[0.06em] uppercase px-5 py-3 rounded-[2px] hover:border-white/40 hover:text-white transition-all duration-200">
                WhatsApp / Call
              </a>
            </div>
          </div>
          {heroVisual && (
            <figure className="hidden lg:block">
              <ViewfinderFrame label={heroVisual.label}>
                <PremiumImage
                  assets={heroVisual.assets}
                  altText={heroVisual.alt}
                  dominantColor={heroVisual.dominantColor || '#2b2a27'}
                  className="w-full aspect-[4/5] rounded-[2px]"
                  sizes="440px"
                  priority
                />
              </ViewfinderFrame>
              {heroVisual.caption && (
                <figcaption className="text-[11px] font-light text-white/60 mt-2 pl-2.5">{heroVisual.caption}</figcaption>
              )}
            </figure>
          )}
          </div>
        </div>
      </div>

      {/* ── CAUTION CALLOUT ──────────────────────────────── */}
      {heroCaution && (
        <div className="bg-gold/[0.08] border-b border-gold/20">
          <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,48px)] py-4">
            <p className="text-[12px] font-light text-[#7A5200] leading-[1.7]">
              {heroCautionTitle && <strong className="font-medium">{heroCautionTitle} </strong>}
              {heroCaution}
            </p>
          </div>
        </div>
      )}

      {/* ── QUICK SUMMARY ────────────────────────────────── */}
      <div className="bg-warm border-b border-black/[0.07] py-8">
        <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,48px)]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {summaryItems.map((item, i) => (
              <div key={i} className="flex gap-2.5 items-start bg-white border border-black/[0.06] rounded-[3px] px-4 py-3">
                <span className="w-1.5 h-1.5 rounded-full bg-ember flex-shrink-0 mt-1.5" aria-hidden="true" />
                <span className="text-[12px] font-light text-steel leading-[1.6]">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── MAIN SECTIONS ────────────────────────────────── */}
      {aside ? (
        <div className="bg-cream py-14">
          <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,48px)] grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] gap-12 xl:gap-16 items-start">
            <div className="divide-y divide-black/[0.08]">
              {sections.map((section) => (
                <section key={section.heading} className="py-10 first:pt-0">
                  <h2 className="font-serif font-light text-ink text-display-sm mb-6 leading-[1.2] tracking-[-0.015em]">
                    {section.heading}
                  </h2>
                  <div className="text-[14px] font-light text-steel leading-[1.8] space-y-4 max-w-[760px]">
                    {section.content}
                  </div>
                </section>
              ))}
            </div>

            <aside aria-label="At a glance" className="lg:sticky lg:top-28 space-y-5">
              {aside.image && (
                <figure>
                  <ViewfinderFrame label={aside.image.label}>
                    <PremiumImage
                      assets={aside.image.assets}
                      altText={aside.image.alt}
                      dominantColor={aside.image.dominantColor || '#8a7a62'}
                      className={`w-full ${aside.image.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'} rounded-[2px]`}
                      sizes="(max-width: 1024px) 100vw, 340px"
                    />
                  </ViewfinderFrame>
                  {aside.image.caption && (
                    <figcaption className="text-[11px] font-light text-stone mt-1.5 pl-2.5">{aside.image.caption}</figcaption>
                  )}
                </figure>
              )}

              {aside.credit && (
                <div className="bg-warm border border-black/[0.07] border-l-2 border-l-ember rounded-[3px] p-5">
                  <p className="text-[10px] font-medium text-ember-ink tracking-[0.14em] uppercase mb-2">From our production history</p>
                  <p className="text-[12px] font-medium text-ink mb-1">{aside.credit.year} · {aside.credit.client}</p>
                  <p className="font-serif text-[17px] font-light text-ink leading-[1.35] mb-2">{aside.credit.production}</p>
                  <p className="text-[12px] font-light text-steel leading-[1.65]">{aside.credit.location}. {aside.credit.support}</p>
                  <Link href="/clients" className="inline-block mt-3 text-[12px] font-light text-ink underline decoration-ember/60 underline-offset-[3px] hover:decoration-ink">
                    Full production history
                  </Link>
                </div>
              )}

              {/* Desktop only: on phones the full checklist and buttons follow straight after */}
              <div className="hidden lg:block bg-ink rounded-[3px] p-5">
                {aside.checklist && aside.checklist.length > 0 && (
                  <>
                    <p className="text-[10px] font-medium text-ember tracking-[0.14em] uppercase mb-3">Send us first</p>
                    <ul className="space-y-2 mb-5">
                      {aside.checklist.slice(0, 4).map((item) => (
                        <li key={item} className="flex gap-2 items-start text-[12px] font-light text-white/80 leading-[1.55]">
                          <span className="w-1 h-1 rounded-full bg-ember flex-shrink-0 mt-[7px]" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                <Link href={primaryCtaHref} className="flex justify-center bg-ember text-ink text-[11px] font-medium tracking-[0.08em] uppercase px-4 py-3 rounded-[2px] hover:bg-ember-glow transition-colors">
                  {primaryCta}
                </Link>
                <a href={`https://wa.me/${SITE.whatsapp1Raw}`} target="_blank" rel="noopener noreferrer" className="flex justify-center mt-2 text-white/80 border border-white/20 text-[11px] font-medium tracking-[0.06em] uppercase px-4 py-2.5 rounded-[2px] hover:border-white/50 hover:text-white transition-colors">
                  WhatsApp {SITE.whatsapp1}
                </a>
              </div>
            </aside>
          </div>
        </div>
      ) : sections.map((section, i) => (
        <section key={section.heading} className={i % 2 === 0 ? 'bg-cream py-14' : 'bg-warm py-14'}>
          <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,48px)]">
            <h2 className="font-serif font-light text-ink text-display-sm mb-6 leading-[1.2] tracking-[-0.015em]">
              {section.heading}
            </h2>
            <div className="text-[14px] font-light text-steel leading-[1.8] space-y-4 max-w-[820px]">
              {section.content}
            </div>
          </div>
        </section>
      ))}

      {/* ── WHAT WE NEED ─────────────────────────────────── */}
      {whatWeNeed && (
        <section className="bg-ash py-14">
          <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,48px)]">
            <h2 className="font-serif font-light text-white text-display-sm mb-8 tracking-[-0.015em]">
              What We Need From You
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-[860px]">
              {whatWeNeed.map((item, i) => (
                <div key={i} className="flex gap-2.5 items-start bg-white/[0.04] border border-white/[0.07] rounded-[3px] px-4 py-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-ember flex-shrink-0 mt-1.5" aria-hidden="true" />
                  <span className="text-[12px] font-light text-white/55 leading-[1.6]">{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Link href={primaryCtaHref} className="inline-flex items-center gap-2 bg-ember text-ink text-[11px] font-medium tracking-[0.08em] uppercase px-6 py-3 rounded-[2px] hover:bg-ember-glow transition-all duration-200">
                {primaryCta}
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ── RELATED SERVICES ─────────────────────────────── */}
      {related && related.length > 0 && (
        <section className="bg-[#EDEBE5] py-12">
          <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,48px)]">
            {reading && reading.length > 0 && (
              <div className="mb-10">
                <h2 className="font-serif font-light text-ink text-[22px] mb-4 italic">Producer guide</h2>
                <ul className="space-y-2">
                  {reading.map((r) => (
                    <li key={r.href}>
                      <Link href={r.href} className="text-[15px] font-light text-[#8A5A1C] underline underline-offset-4 decoration-[#8A5A1C]/40 hover:decoration-[#8A5A1C] transition-colors">
                        {r.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <h2 className="font-serif font-light text-ink text-[22px] mb-6 italic">Related services</h2>
            <div className="flex flex-wrap gap-3">
              {related.map((r) => (
                <Link key={r.href} href={r.href} className="inline-flex items-center gap-1.5 bg-cream border border-black/[0.09] text-[12px] font-light text-steel px-4 py-2 rounded-[2px] hover:border-ember hover:text-ember transition-all duration-200 arrow-link">
                  {r.label}
                </Link>
              ))}
              <Link href="/ethiopia-film-fixer-services" className="inline-flex items-center gap-1.5 bg-cream border border-black/[0.09] text-[12px] font-light text-steel px-4 py-2 rounded-[2px] hover:border-ember hover:text-ember transition-all duration-200 arrow-link">
                All film fixer services
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ── FAQs ─────────────────────────────────────────── */}
      {faqs && faqs.length > 0 && (
        <section className="bg-cream py-14" aria-labelledby="faq-heading">
          <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,48px)]">
            <h2 id="faq-heading" className="font-serif font-light text-ink text-display-sm mb-8 tracking-[-0.015em]">
              FAQs
            </h2>
            <div className="max-w-[760px] space-y-0">
              {faqs.map((faq, i) => (
                <details key={i} className="group border-b border-black/[0.07] py-1">
                  <summary className="flex justify-between items-center cursor-pointer py-3 list-none">
                    <h3 className="text-[13px] font-medium text-ink pr-6 leading-[1.4]">{faq.q}</h3>
                    <span className="w-5 h-5 flex-shrink-0 rounded-full border border-black/15 flex items-center justify-center text-[11px] text-steel group-open:rotate-45 transition-transform duration-200">+</span>
                  </summary>
                  <p className="text-[13px] font-light text-steel leading-[1.75] pb-4 pr-8">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── FINAL CTA ────────────────────────────────────── */}
      <section className="bg-ash py-16 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.025) 1px,transparent 1px)', backgroundSize: '48px 48px' }} aria-hidden="true" />
        {ctaVisual && <CtaPhoto image={ctaVisual} />}
        <div className="relative z-10 max-w-[1240px] mx-auto px-[clamp(20px,4vw,48px)]">
          <div className="max-w-[580px]">
            <h2 className="font-serif font-light text-white text-display-md mb-4 italic leading-[1.2]">{ctaHeading}</h2>
            <p className="text-[14px] font-light text-white/75 leading-[1.8] mb-7">{ctaBody}</p>
            <div className="flex flex-wrap gap-3 mb-5">
              <Link href={primaryCtaHref} className="inline-flex items-center gap-2 bg-ember text-ink text-[12px] font-medium tracking-[0.07em] uppercase px-7 py-3.5 rounded-[2px] hover:bg-ember-glow transition-all duration-200 hover:-translate-y-px">
                {ctaButtonLabel}
              </Link>
              <a href={`https://wa.me/${SITE.whatsapp1Raw}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-transparent text-white/65 border border-white/20 text-[12px] font-medium uppercase px-5 py-3.5 rounded-[2px] hover:border-white/40 hover:text-white transition-all">
                WhatsApp / Call
              </a>
            </div>
            <p className="text-[11px] text-white/60 font-light">{SITE.email} &nbsp;|&nbsp; {SITE.whatsapp1}</p>
          </div>
        </div>
      </section>

    </div>
  )
}
