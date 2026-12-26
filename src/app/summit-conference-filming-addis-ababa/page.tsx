import type { Metadata } from 'next'
import Link from 'next/link'
import { PremiumImage } from '@/components/ui/PremiumImage'
import { JsonLd } from '@/components/seo/JsonLd'
import { BriefLink } from '@/components/cop32/BriefLink'
import { SITE } from '@/lib/constants'
import { absoluteUrl, organizationId, pageImageNode, websiteId } from '@/lib/schema'
import { sharePath } from '@/lib/shareImages'

/* ── Permanent service page: production support at international conferences in Addis Ababa.
   Only services confirmed by Sawla Films (16 December 2026) are listed. Not offered: live
   transmission or uplinks, simultaneous interpretation, issuing badges. Crew and equipment come
   from vetted local suppliers. ── */

const PATH = '/summit-conference-filming-addis-ababa'
const REVIEWED_ISO = '2026-12-16'
const REVIEWED_LABEL = '16 December 2026'
const TITLE = 'Summit & Conference Filming in Addis Ababa | Sawla Films'
const DESCRIPTION =
  'Accreditation paperwork, journalist visa letters, customs, transport, recces and off-site stories for film crews at international conferences in Addis Ababa.'

const INTERVIEW = 'sawla-films-local-crew-network-on-camera-interview-translation-ethiopiajpg'
const assetsFor = (name: string) => ({
  full: `/${name}/${name}-full.webp`,
  medium: `/${name}/${name}-medium.webp`,
  thumb: `/${name}/${name}-thumb.avif`,
})
const PREVIEW_IMAGE = `${SITE.url}${sharePath(INTERVIEW)}`

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    type: 'website',
    siteName: 'Ethiopia Film Fixer | Sawla Films',
    url: PATH,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: PREVIEW_IMAGE, width: 1200, height: 630, alt: 'A Sawla Films camera operator filming a seated interview', type: 'image/jpeg' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [PREVIEW_IMAGE] },
}

/* ── Content ───────────────────────────────────────────────────────────────── */

const BEFORE = [
  {
    title: 'Accreditation paperwork',
    body: 'We prepare and submit badge registration and security clearance paperwork with the organisers and press offices, and follow it up. The organisers issue the badges.',
  },
  {
    title: 'Journalist visas and Ethiopian media accreditation',
    body: 'We issue invitation letters and help prepare the documents for journalist visas and Ethiopian media accreditation. The authorities make the decisions.',
  },
  {
    title: 'Filming permits for off-site work',
    body: 'Media permissions from national and local authorities for city B-roll, field visits and side events outside the venue.',
  },
  {
    title: 'Customs and temporary import',
    body: 'Itemised kit manifests with serial numbers and values, temporary import arrangements, and airport meet-and-clear support at Bole International Airport.',
  },
  {
    title: 'Location recce and off-site stories',
    body: 'We identify and clear off-site locations, such as health facilities, NGO projects, farms and landmarks, and send photo and video scouts before you land.',
  },
  {
    title: 'Contributors and informed consent',
    body: 'Pre-interviews with community members, programme participants and local experts, culturally appropriate release forms, and fair compensation where appropriate.',
  },
]

const DURING = [
  {
    title: 'Transport and convoy routing',
    body: 'Vetted drivers, SUVs, vans and cargo vehicles, scheduled around motorcades, road closures, security zones and airport transfers.',
  },
  {
    title: 'Hotels and production workspace',
    body: 'Rooms near the venue, and a temporary production office or edit suite when your team needs one.',
  },
  {
    title: 'Local crew, equipment and interview interpreters',
    body: 'Camera operators, sound recordists and equipment from vetted local suppliers, and interpreters for interviews in Amharic, Afaan Oromo, Tigrinya, Somali, Afar, Sidama and English.',
  },
  {
    title: 'Editorial research and fact-checking',
    body: 'Local context, background briefings and checked data for campaign films, reports and documentary segments.',
  },
]

const AUDIENCES = [
  'Government delegations and negotiating groups',
  'International and multilateral organisations',
  'NGOs and foundations',
  'Broadcasters and documentary teams',
  'PR, event and creative agencies',
]

const RECORD = [
  { event: 'Second Africa Climate Summit (ACS2)', when: 'September 2025', client: 'Global Green Growth Institute (GGGI)', crew: '3-person crew' },
  { event: 'Second Africa Climate Summit (ACS2)', when: 'September 2025', client: 'African Group of Negotiators (AGN)', crew: '4-person crew' },
  { event: '5th International Conference on Public Health in Africa (CPHIA 2026)', when: 'November 2026', client: 'Bloom Public Health', crew: '4-person crew' },
  { event: '5th International Conference on Public Health in Africa (CPHIA 2026)', when: 'November 2026', client: 'Institut Pasteur de Dakar (IPD)', crew: '2-person crew' },
]

const NOT_OFFERED = [
  'We do not issue conference badges or guarantee accreditation. Organisers and Ethiopian authorities decide.',
  'We do not provide live transmission or uplink services. We can help clear your own transmission kit through customs.',
  'We do not own camera equipment. Crew and kit come from vetted local suppliers, chosen for your brief.',
  'Interpretation is for interviews, not simultaneous conference interpretation.',
]

const FAQS = [
  {
    q: 'Can Sawla Films get us a conference badge?',
    a: 'No one outside the organisers can issue a badge. We prepare and submit the accreditation paperwork with you and follow it up, but the organisers decide. For COP32, accreditation is run by the UNFCCC.',
  },
  {
    q: 'Do journalists need a special visa to film a conference in Ethiopia?',
    a: 'Yes. Media professionals travelling to Ethiopia for work need a journalist visa, not a tourist visa, and foreign media also need Ethiopian media accreditation. Both are separate from a conference badge. We issue invitation letters and help prepare the documents.',
  },
  {
    q: 'Can you clear our broadcast equipment through customs?',
    a: 'Yes. Send an itemised kit list with brands, models, serial numbers and values before you travel. We prepare the manifest and temporary import arrangements and meet you at Bole International Airport. Drones need separate aviation and security approval before you bring them.',
  },
  {
    q: 'Do you provide camera crews and equipment?',
    a: 'Yes, through vetted local suppliers. We match camera operators, sound recordists and equipment to your brief, and tell you what is available locally before you decide what to bring.',
  },
  {
    q: 'Do you offer live transmission or satellite uplinks?',
    a: 'No. We do not provide live transmission services. If you bring your own transmission equipment, we can include it in your customs manifest. Check any licensing requirements for transmission equipment before you travel.',
  },
  {
    q: 'Which conferences have you supported in Addis Ababa?',
    a: 'We supported the Global Green Growth Institute and the African Group of Negotiators at the Second Africa Climate Summit in September 2025, and Bloom Public Health and Institut Pasteur de Dakar at CPHIA 2026 in November 2026.',
  },
  {
    q: 'Can you support filming outside Addis Ababa after the conference?',
    a: 'Yes. We plan regional filming permissions, 4x4 transport, local interpreters and logistics, working with our sister company Sawla Tours, and check current access conditions before you commit.',
  },
  {
    q: 'How early should we contact you?',
    a: 'As soon as you know you are going. Visas, Ethiopian media accreditation, conference accreditation and customs all take time, and hotels and vehicles near the venue fill up before large summits.',
  },
]

/* ── Structured data ─────────────────────────────────────────────────────────── */
function pageSchema() {
  const url = absoluteUrl(PATH)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: 'Summit and Conference Filming in Addis Ababa',
        description: DESCRIPTION,
        isPartOf: { '@id': websiteId },
        about: { '@id': `${url}#service` },
        primaryImageOfPage: pageImageNode('/summit-conference-filming-addis-ababa'),
        inLanguage: 'en',
        dateModified: REVIEWED_ISO,
        lastReviewed: REVIEWED_ISO,
        reviewedBy: { '@type': 'Person', name: 'Metti', jobTitle: 'CEO', worksFor: { '@id': organizationId } },
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: 'Summit and conference filming support in Addis Ababa',
        serviceType: 'Film fixer and production support for international conferences',
        description: DESCRIPTION,
        provider: { '@id': organizationId },
        areaServed: {
          '@type': 'City',
          name: 'Addis Ababa',
          containedInPlace: { '@type': 'Country', name: 'Ethiopia' },
        },
        audience: AUDIENCES.map((a) => ({ '@type': 'Audience', audienceType: a })),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Summit and conference production support',
          itemListElement: [...BEFORE, ...DURING].map((s, i) => ({
            '@type': 'Offer',
            position: i + 1,
            itemOffered: { '@type': 'Service', name: s.title, description: s.body },
          })),
        },
        url,
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        isPartOf: { '@id': `${url}#webpage` },
        mainEntity: FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  }
}

/* ── Styles ───────────────────────────────────────────────────────────────── */
const wrap = 'max-w-[1240px] mx-auto px-[clamp(20px,4vw,48px)]'
const h2 = 'font-serif font-light text-ink text-display-sm leading-[1.2] tracking-[-0.015em]'
const inlineLink = 'text-ink underline decoration-ember/60 underline-offset-[3px] hover:decoration-ink transition-colors'

function ServiceList({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
      {items.map((s) => (
        <li key={s.title} className="border-t border-black/[0.1] pt-5">
          <h4 className="font-serif text-[20px] font-light text-ink leading-[1.3] mb-2">{s.title}</h4>
          <p className="text-[14px] font-light text-steel leading-[1.75]">{s.body}</p>
        </li>
      ))}
    </ul>
  )
}

export default function SummitConferencePage() {
  return (
    <div className="min-h-screen">
      <JsonLd id="summit-conference-schema" data={pageSchema()} />

      {/* ── HERO (text-led) ── */}
      <div className="bg-ink pt-[80px] pb-16 sm:pb-20 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.025) 1px,transparent 1px)', backgroundSize: '48px 48px' }} aria-hidden="true" />
        <div className={`relative z-10 ${wrap}`}>
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-[10px] text-white/60 uppercase tracking-[0.1em]">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li aria-hidden="true" className="text-white/40">›</li>
              <li><Link href="/ethiopia-film-fixer-services" className="hover:text-white transition-colors">Services</Link></li>
              <li aria-hidden="true" className="text-white/40">›</li>
              <li aria-current="page" className="text-white/80">Summit &amp; Conference Filming</li>
            </ol>
          </nav>
          <div className="max-w-[720px]">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-medium tracking-[0.16em] uppercase text-ember mb-5">
              <span className="block w-6 h-px bg-ember flex-shrink-0" aria-hidden="true" />
              Production support for international conferences
            </p>
            <h1 className="font-serif font-light text-white leading-[1.06] tracking-[-0.02em] mb-6" style={{ fontSize: 'clamp(34px,5vw,58px)' }}>
              Summit and Conference Filming in Addis Ababa
            </h1>
            <p className="text-[16px] sm:text-[17px] font-light text-white/85 leading-[1.75] mb-8">
              Your crew arrives with visas, accreditation paperwork, customs and transport already in place. Sawla
              Films supports delegations, international organisations, NGOs and media at conferences in Addis
              Ababa, from the venue floor to the off-site stories that give your film a sense of place.
            </p>
            <BriefLink placement="hero" campaign="conference" label="Plan your conference shoot" />
            <p className="text-[13px] font-light text-white/75 leading-[1.7] mt-4">
              Send the conference name, your dates, crew size and what you need covered.
            </p>
          </div>
        </div>
      </div>

      {/* ── QUICK ANSWER ── */}
      <section aria-labelledby="quick-answer" className="bg-gold/[0.07] border-b border-gold/20 py-8">
        <div className={wrap}>
          <h2 id="quick-answer" className="text-[11px] font-medium text-ember-ink tracking-[0.14em] uppercase mb-3">
            Who can help a film crew at a conference in Addis Ababa?
          </h2>
          <p className="text-[15px] font-light text-ink leading-[1.8] max-w-[860px]">
            Sawla Films, an independent film fixer based in Addis Ababa since 2009. We prepare accreditation paperwork,
            issue invitation letters for journalist visas, clear equipment through customs, arrange transport around
            summit road closures, and plan off-site interviews and stories with proper consent. We supported crews at
            the Second Africa Climate Summit (2025) and CPHIA 2026. We do not issue conference badges or provide live
            transmission.
          </p>
        </div>
      </section>

      {/* ── TRACK RECORD ── */}
      <section aria-labelledby="record" className="bg-cream py-16 sm:py-20">
        <div className={wrap}>
          <h2 id="record" className={`${h2} mb-4`}>Conferences we have supported</h2>
          <p className="text-[14px] font-light text-steel leading-[1.8] max-w-[720px] mb-8">
            Both conferences took place at the Addis International Convention Center. Read the full account in{' '}
            <Link href="/blog/filming-international-conferences-addis-ababa" className={inlineLink}>
              lessons from filming ACS2 and CPHIA 2026
            </Link>
            .
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-[14px] border-collapse">
              <caption className="sr-only">Conferences supported by Sawla Films in Addis Ababa</caption>
              <thead>
                <tr className="border-b-2 border-ember/30 text-left">
                  <th scope="col" className="py-3 pr-6 font-medium text-ink">Conference</th>
                  <th scope="col" className="py-3 pr-6 font-medium text-ink">When</th>
                  <th scope="col" className="py-3 pr-6 font-medium text-ink">Client</th>
                  <th scope="col" className="py-3 font-medium text-ink">Crew</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.07]">
                {RECORD.map((r) => (
                  <tr key={r.client}>
                    <td className="py-3 pr-6 font-light text-steel align-top">{r.event}</td>
                    <td className="py-3 pr-6 font-light text-steel align-top whitespace-nowrap">{r.when}</td>
                    <td className="py-3 pr-6 font-light text-ink align-top">{r.client}</td>
                    <td className="py-3 font-light text-steel align-top whitespace-nowrap">{r.crew}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section aria-labelledby="services" className="bg-warm py-16 sm:py-20">
        <div className={wrap}>
          <h2 id="services" className={`${h2} mb-4`}>What we handle</h2>
          <p className="text-[14px] font-light text-steel leading-[1.8] max-w-[720px] mb-12">
            Most of the work happens before your crew lands. By the time the cameras are in Addis Ababa, the hard
            decisions have already been made.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-12 items-start">
            <div className="space-y-14">
              <div>
                <h3 className="text-[11px] font-medium text-ember-ink tracking-[0.14em] uppercase mb-6">Before you arrive</h3>
                <ServiceList items={BEFORE} />
              </div>
              <div>
                <h3 className="text-[11px] font-medium text-ember-ink tracking-[0.14em] uppercase mb-6">During the conference</h3>
                <ServiceList items={DURING} />
              </div>
              <div>
                <h3 className="text-[11px] font-medium text-ember-ink tracking-[0.14em] uppercase mb-6">After the conference</h3>
                <ServiceList
                  items={[
                    {
                      title: 'Regional filming',
                      body: 'Extend your stay for a story beyond Addis Ababa: regional permissions, 4x4 transport and field logistics with our sister company Sawla Tours.',
                    },
                  ]}
                />
              </div>
            </div>

            <figure className="lg:sticky lg:top-28">
              <PremiumImage
                assets={assetsFor(INTERVIEW)}
                altText="A Sawla Films camera operator filming a seated two-person interview with microphones"
                dominantColor="#8a7a62"
                className="w-full aspect-[4/3] rounded-[4px]"
                sizes="(max-width: 1024px) 100vw, 360px"
              />
              <figcaption className="text-[12px] font-light text-stone leading-[1.6] mt-3">
                An interview recorded by a Sawla Films crew in Ethiopia.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ── WHO + WHAT WE DON'T DO ── */}
      <section aria-labelledby="who" className="bg-cream py-16 sm:py-20">
        <div className={`${wrap} grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20`}>
          <div>
            <h2 id="who" className={`${h2} mb-6`}>Who we work with</h2>
            <ul className="space-y-3">
              {AUDIENCES.map((a) => (
                <li key={a} className="flex gap-3 text-[14px] font-light text-steel leading-[1.7]">
                  <span className="mt-[0.6em] w-1.5 h-1.5 rounded-full bg-ember flex-shrink-0" aria-hidden="true" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={`${h2} mb-6`}>What we don’t do</h2>
            <ul className="space-y-3">
              {NOT_OFFERED.map((a) => (
                <li key={a} className="flex gap-3 text-[14px] font-light text-steel leading-[1.7]">
                  <span className="mt-[0.6em] w-1.5 h-1.5 rounded-full bg-stone flex-shrink-0" aria-hidden="true" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── COP32 ── */}
      <section aria-labelledby="cop32" className="bg-[#EDEBE5] py-14">
        <div className={`${wrap} grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 md:items-center`}>
          <div>
            <p className="text-[11px] font-medium text-ember-ink tracking-[0.14em] uppercase mb-2">Next: Addis Ababa, 8–19 November 2027</p>
            <h2 id="cop32" className={`${h2} mb-2`}>Filming during COP32</h2>
            <p className="text-[14px] font-light text-steel leading-[1.75] max-w-[640px]">
              The UN climate conference comes to Addis Ababa in November 2027. See what we offer for off-site
              interviews, story research and field shoots around it.
            </p>
          </div>
          <Link href="/cop32-ethiopia-2027" className="inline-flex items-center gap-2 self-start md:self-center text-[12px] font-medium tracking-[0.08em] uppercase text-ink border border-ink/30 px-5 py-3 rounded-[2px] hover:border-ink hover:bg-ink hover:text-white transition-all duration-200">
            COP32 production support <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section aria-labelledby="faq" className="bg-cream py-16 sm:py-20">
        <div className={wrap}>
          <h2 id="faq" className={`${h2} mb-8`}>Questions from producers</h2>
          <div className="max-w-[760px]">
            {FAQS.map((faq) => (
              <details key={faq.q} className="group border-b border-black/[0.08] py-1">
                <summary className="flex justify-between items-center gap-6 cursor-pointer py-4 list-none rounded-[2px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember-ink">
                  <h3 className="text-[15px] font-medium text-ink leading-[1.45]">{faq.q}</h3>
                  <span className="w-6 h-6 flex-shrink-0 rounded-full border border-black/20 flex items-center justify-center text-[13px] text-steel group-open:rotate-45 transition-transform duration-200 motion-reduce:transition-none" aria-hidden="true">+</span>
                </summary>
                <p className="text-[14px] font-light text-steel leading-[1.8] pb-5 pr-8">{faq.a}</p>
              </details>
            ))}
          </div>

          <nav aria-labelledby="related" className="mt-12 max-w-[900px]">
            <h3 id="related" className="text-[11px] font-medium text-stone tracking-[0.12em] uppercase mb-3">Related guides and services</h3>
            <ul className="flex flex-wrap gap-2">
              {[
                { label: 'COP32 accreditation vs filming permission', href: '/blog/cop32-accreditation-vs-filming-permission-ethiopia' },
                { label: 'Customs and equipment import', href: '/customs-clearance-film-equipment-ethiopia' },
                { label: 'Filming permits in Ethiopia', href: '/filming-permits-ethiopia' },
                { label: 'Local crew and translators', href: '/local-crew-translators-ethiopia' },
                { label: 'Production logistics', href: '/production-logistics-ethiopia' },
              ].map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="inline-block text-[13px] font-light text-steel border border-black/[0.12] px-3 py-1.5 rounded-[2px] hover:border-ink hover:text-ink transition-colors">
                    {r.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <p className="text-[12px] font-light text-stone mt-10">
            Reviewed by Metti, CEO, on <time dateTime={REVIEWED_ISO}>{REVIEWED_LABEL}</time>.
          </p>
        </div>
      </section>

      {/* ── CLOSING ACTION ── */}
      <section aria-labelledby="closing" className="bg-ash py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.025) 1px,transparent 1px)', backgroundSize: '48px 48px' }} aria-hidden="true" />
        <div className={`relative z-10 ${wrap}`}>
          <div className="max-w-[600px]">
            <h2 id="closing" className="font-serif font-light text-white text-display-md italic leading-[1.2] mb-4">
              Covering a conference in Addis Ababa?
            </h2>
            <p className="text-[15px] font-light text-white/80 leading-[1.8] mb-8">
              Tell us the conference, your role, your dates and crew, and what you need on camera. We will tell you what
              to start first and what we need to prepare a quote.
            </p>
            <BriefLink placement="closing" campaign="conference" label="Plan your conference shoot" />
          </div>
        </div>
      </section>
    </div>
  )
}
