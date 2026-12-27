import type { Metadata } from 'next'
import Link from 'next/link'
import { PremiumImage } from '@/components/ui/PremiumImage'
import { JsonLd } from '@/components/seo/JsonLd'
import { BriefLink } from '@/components/cop32/BriefLink'
import { SITE } from '@/lib/constants'
import { absoluteUrl, organizationId, pageImageNode, websiteId } from '@/lib/schema'
import { sharePath } from '@/lib/shareImages'

/* ── Page identity ─────────────────────────────────────────────────────────────
   Campaign page for the UN climate conference in Addis Ababa.
   Dates: UNFCCC decision 18/CP.30 (Addis Ababa, 8–19 November 2027).
   Review monthly; after 19 November 2027 remove booking language (see docs). */

const PATH = '/cop32-ethiopia-2027'
// Change only after a real check of the official sources (see docs/COP32-REVIEW.md)
const REVIEWED_ISO = '2026-12-16'
const REVIEWED_LABEL = '16 December 2026'
const TITLE = 'COP32 Ethiopia 2027 | Addis Ababa Film Fixer | Sawla Films'
const DESCRIPTION =
  'Planning a COP32 shoot in Addis Ababa? Sawla Films helps with Ethiopian contributors, off-site interviews, local crews, permits and field logistics.'

const STREET = 'sawla-films-urban-documentary-crew-street-filming-logistics-addis-ababa-ethiopiajpg'
const INTERVIEW = 'sawla-films-local-crew-network-on-camera-interview-translation-ethiopiajpg'
const assetsFor = (name: string) => ({
  full: `/${name}/${name}-full.webp`,
  medium: `/${name}/${name}-medium.webp`,
  thumb: `/${name}/${name}-thumb.avif`,
})
const PREVIEW_IMAGE = `${SITE.url}${sharePath(STREET)}`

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
    images: [{ url: PREVIEW_IMAGE, width: 1200, height: 630, alt: 'A Sawla Films crew filming on a street in Addis Ababa', type: 'image/jpeg' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [PREVIEW_IMAGE],
  },
}

/* ── Content ───────────────────────────────────────────────────────────────── */

const ASSIGNMENTS = [
  {
    who: 'For newsrooms and correspondents',
    title: 'An interview between briefings',
    body: 'Give us the time your correspondent must be back. We’ll check whether a contributor and a quiet location can fit that window, including travel, setup and time to send the footage. If the trip is too tight, we can explore a closer interview.',
  },
  {
    who: 'For documentary teams',
    title: 'A documentary beyond Addis Ababa',
    body: 'We start with the scene you want to follow. A local producer can research contributors, check what is happening at the proposed location in November and work out which days the crew will need for travel, permissions and filming.',
  },
  {
    who: 'For NGOs, delegations and communications teams',
    title: 'A partner story or private event',
    body: 'For an NGO, delegation or communications team, we can plan interviews and coverage at an independently booked venue. Tell us where the footage will appear so we can agree on consent, languages and delivery with you.',
  },
]

const STORIES = [
  {
    place: 'Addis Ababa · Merkato',
    title: 'What is worth repairing in Addis Ababa?',
    body: 'At Minalesh Tera in Merkato, follow one item from the person selling it to someone deciding whether to repair it, strip it for parts or pass it on. What makes that decision pay?',
  },
  {
    place: 'Addis Ababa',
    title: 'When does a driver stop to charge?',
    body: 'Follow an electric taxi driver through a shift in Addis. Ask how charging time affects the trips they accept and what they take home. A second driver might tell a different story.',
  },
  {
    place: 'Kafa · separate regional assignment',
    title: 'Who decides which trees stay on a coffee farm?',
    body: 'In Kafa, ask a grower to walk through the plot and explain a decision about shade. A buyer in Addis can describe what reaches the roasting table. Plan the farm visit as a separate field assignment.',
  },
]

const PLAN_STEPS = [
  {
    title: 'Send the scene and your deadline',
    body: 'One essential scene, your filming window, crew size and when the footage must reach your desk. A provisional brief is fine.',
  },
  {
    title: 'We check people, places and permissions',
    body: 'A local producer researches possible contributors, locations and the permissions your shoot would need, and tells you what looks workable.',
  },
  {
    title: 'Handle conference accreditation separately',
    body: 'If you also need to be inside the conference, follow the UNFCCC’s current press instructions for your role. Accreditation and filming permission are separate processes.',
  },
  {
    title: 'Confirm crew, kit and schedule',
    body: 'We prepare the quote: local crew, equipment, travel days, customs review for any kit you bring, and a backup if access or timing changes.',
  },
]

const RELATED = [
  { label: 'Summit and conference filming', href: '/summit-conference-filming-addis-ababa' },
  { label: 'Local crew and translators', href: '/local-crew-translators-ethiopia' },
  { label: 'Location scouting', href: '/location-scouting-ethiopia' },
  { label: 'Production logistics', href: '/production-logistics-ethiopia' },
  { label: 'Drone permits', href: '/drone-permits-ethiopia' },
  { label: 'Bringing film equipment to Ethiopia', href: '/bringing-film-equipment-to-ethiopia' },
  { label: 'Ethiopia film production costs', href: '/ethiopia-film-production-costs' },
]

const FAQS = [
  {
    q: 'Can you arrange an interview if our team stays at the conference?',
    a: 'We can check whether a local crew can record an off-site interview to your brief. Send your framing, sound and delivery requirements so we can assess timing and cost.',
  },
  {
    q: 'Should we bring equipment or hire locally?',
    a: 'Send your essential kit list and indicate what you could rent. We’ll check local availability and flag what needs further customs or permit review before you decide.',
  },
  {
    q: 'Does a COP32 badge let us film elsewhere in Addis Ababa?',
    a: 'No. Conference accreditation covers the conference. Filming at other locations in Ethiopia needs its own permissions from the relevant authorities and location owners, and consent from the people you film. We can check what your proposed shoot needs.',
  },
  {
    q: 'Do journalists need a special visa to work in Ethiopia?',
    a: 'Yes. Media professionals travelling to Ethiopia for work need a journalist visa, not a tourist visa, and foreign media also need Ethiopian media accreditation. Both are separate from a COP32 badge. We can issue invitation letters and help prepare the documents; the authorities make the decisions.',
  },
  {
    q: 'Can you support filming outside Addis Ababa after the conference?',
    a: 'Yes. Many crews extend their stay for a regional story. We plan regional filming permissions, 4x4 transport, local interpreters and logistics, working with our sister company Sawla Tours, and check current access conditions before you commit.',
  },
  {
    q: 'Can we fly a drone in Addis Ababa during COP32?',
    a: 'Do not plan on aerial shots until approval is confirmed. Drone filming in Ethiopia needs separate aviation and security approval, and controls around a major international conference may be tighter. Tell us the location and the shot you need, and we will check what is possible.',
  },
  {
    q: 'Can you provide interpreters and a local producer?',
    a: 'Yes. Our team works in Amharic, Afaan Oromo, Tigrinya, Somali, Afar, Sidama and English. We provide interpreters for interviews. Tell us the language of each interview when you send your brief.',
  },
  {
    q: 'How much does a COP32 shoot in Ethiopia cost?',
    a: 'It depends on the scene, locations, crew, kit, travel days and delivery. We separate research, production and delivery costs, send a written scope before any third-party costs are incurred and show which costs depend on others.',
  },
  {
    q: 'How soon should we get in touch?',
    a: 'As soon as you have a possible filming window. A city interview and a regional documentary need different preparation. We’ll identify which decisions affect your schedule first.',
  },
]

/* ── Structured data: the visible page and the service it describes ─────────── */
function cop32Schema() {
  const url = absoluteUrl(PATH)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: 'Filming in Ethiopia during COP32',
        description: DESCRIPTION,
        isPartOf: { '@id': websiteId },
        about: { '@id': `${url}#service` },
        primaryImageOfPage: pageImageNode('/cop32-ethiopia-2027'),
        inLanguage: 'en',
        dateModified: REVIEWED_ISO,
        lastReviewed: REVIEWED_ISO,
        reviewedBy: { '@type': 'Person', name: 'Metti', jobTitle: 'CEO', worksFor: { '@id': organizationId } },
        publisher: { '@id': organizationId },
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
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: 'Production support for filming in Ethiopia during COP32',
        serviceType: 'Film fixer and production support',
        description:
          'Independent production support in Addis Ababa and across Ethiopia around the UN climate conference: off-site interviews, story research, local crews, permissions and field logistics. Does not include conference accreditation.',
        provider: { '@id': organizationId },
        areaServed: { '@type': 'Country', name: 'Ethiopia' },
        audience: [
          { '@type': 'Audience', audienceType: 'International broadcasters and newsrooms' },
          { '@type': 'Audience', audienceType: 'Documentary producers' },
          { '@type': 'Audience', audienceType: 'NGOs, foundations and multilateral organisations' },
          { '@type': 'Audience', audienceType: 'Government and official delegations' },
          { '@type': 'Audience', audienceType: 'PR, event and creative agencies' },
        ],
        url,
      },
    ],
  }
}

/* ── Shared styles ─────────────────────────────────────────────────────────── */
const wrap = 'max-w-[1240px] mx-auto px-[clamp(20px,4vw,48px)]'
const h2 = 'font-serif font-light text-ink text-display-sm leading-[1.2] tracking-[-0.015em]'
const inlineLink = 'text-ink underline decoration-ember/60 underline-offset-[3px] hover:decoration-ink transition-colors'

export default function Cop32Page() {
  return (
    <div className="min-h-screen">
      <JsonLd id="cop32-page-schema" data={cop32Schema()} />

      {/* ── HERO ── */}
      <div className="bg-ink pt-[80px] pb-16 sm:pb-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <PremiumImage
            assets={assetsFor(STREET)}
            altText="A Sawla Films crew with camera and boom microphone filming on a street in Addis Ababa"
            dominantColor="#2b2a27"
            className="w-full h-full"
            useFullResolution
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-ink/80" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-ink/20" />
        </div>

        <div className={`relative z-10 ${wrap}`}>
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-[10px] text-white/60 uppercase tracking-[0.1em]">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li aria-hidden="true" className="text-white/40">›</li>
              <li><Link href="/summit-conference-filming-addis-ababa" className="hover:text-white transition-colors">Conference Filming</Link></li>
              <li aria-hidden="true" className="text-white/40">›</li>
              <li aria-current="page" className="text-white/80">COP32 Ethiopia 2027</li>
            </ol>
          </nav>

          <div className="max-w-[680px]">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-medium tracking-[0.16em] uppercase text-ember mb-5">
              <span className="block w-6 h-px bg-ember flex-shrink-0" aria-hidden="true" />
              Addis Ababa, Ethiopia&nbsp;&nbsp;/&nbsp;&nbsp;November 8–19, 2027
            </p>
            <h1 className="font-serif font-light text-white leading-[1.06] tracking-[-0.02em] mb-6" style={{ fontSize: 'clamp(34px,5vw,60px)' }}>
              Filming in Ethiopia during COP32
            </h1>
            <p className="text-[16px] sm:text-[17px] font-light text-white/85 leading-[1.75] mb-8">
              Tell us the scene you need and your deadline. Sawla Films is an independent film fixer and production
              team in Addis Ababa. We arrange off-site interviews and field shoots around the UN climate conference.
            </p>

            <BriefLink placement="hero" />
            <p className="text-[13px] font-light text-white/75 leading-[1.7] mt-4">
              Have your dates, crew size and possible locations ready. A provisional brief is fine.
            </p>

            <p className="mt-8 pt-5 border-t border-white/15 text-[13px] font-light text-white/80 leading-[1.7] max-w-[560px]">
              Sawla Films provides independent production support. We cannot issue conference badges or guarantee
              access to the venue.
            </p>
          </div>
        </div>
      </div>

      {/* ── QUICK ANSWER (answer-first for search and AI tools) ── */}
      <section aria-labelledby="quick-answer" className="bg-gold/[0.07] border-b border-gold/20 py-8">
        <div className={wrap}>
          <h2 id="quick-answer" className="text-[11px] font-medium text-ember-ink tracking-[0.14em] uppercase mb-3">
            Who can help us film in Addis Ababa during COP32?
          </h2>
          <p className="text-[15px] font-light text-ink leading-[1.8] max-w-[860px]">
            Sawla Films, an independent film fixer and production team based in Addis Ababa since 2009, with crews at
            the Second Africa Climate Summit (2025) and CPHIA 2026 in the city. During COP32
            (Addis Ababa, 8–19 November 2027) we research contributors and locations, arrange off-site interviews and
            field shoots, provide local crew and interpreters, support journalist visas, and check filming permissions and equipment customs. We do
            not issue conference badges: accreditation is handled by the UNFCCC. Start by sending the scene you need and
            your deadline.
          </p>
        </div>
      </section>

      {/* ── ASSIGNMENTS ── */}
      <section aria-labelledby="assignments" className="bg-cream py-16 sm:py-20">
        <div className={wrap}>
          <h2 id="assignments" className={`${h2} mb-10`}>What do you need to film?</h2>

          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-14 items-start">
            <ol className="space-y-8">
              {ASSIGNMENTS.map((a, i) => (
                <li key={a.title} className="grid grid-cols-[auto_1fr] gap-5">
                  <span className="font-serif text-[22px] text-ember-ink leading-none pt-1" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="border-b border-black/[0.08] pb-8">
                    <p className="text-[10px] font-medium text-stone tracking-[0.12em] uppercase mb-2">{a.who}</p>
                    <h3 className="font-serif text-[22px] font-light text-ink leading-[1.25] mb-3">{a.title}</h3>
                    <p className="text-[14px] font-light text-steel leading-[1.8]">{a.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <figure className="lg:sticky lg:top-28">
              <PremiumImage
                assets={assetsFor(INTERVIEW)}
                altText="A Sawla Films camera operator filming a seated two-person interview with microphones"
                dominantColor="#8a7a62"
                className="w-full aspect-[4/3] rounded-[4px]"
                sizes="(max-width: 1024px) 100vw, 560px"
              />
              <figcaption className="text-[12px] font-light text-stone leading-[1.6] mt-3">
                An interview recorded by a Sawla Films crew in Ethiopia.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ── HOW TO PLAN ── */}
      <section aria-labelledby="plan" className="bg-[#EDEBE5] py-16 sm:py-20">
        <div className={wrap}>
          <h2 id="plan" className={`${h2} mb-10 max-w-[680px]`}>How to plan a COP32 shoot in Ethiopia</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PLAN_STEPS.map((step, i) => (
              <li key={step.title} className="border-t-2 border-ember pt-5">
                <p className="text-[11px] font-medium text-ember-ink tracking-[0.14em] uppercase mb-2">Step {i + 1}</p>
                <h3 className="font-serif text-[20px] font-light text-ink leading-[1.3] mb-3">{step.title}</h3>
                <p className="text-[14px] font-light text-steel leading-[1.75]">{step.body}</p>
              </li>
            ))}
          </ol>
          <p className="text-[14px] font-light text-steel leading-[1.8] max-w-[760px] mt-10">
            A city interview and a regional documentary need different preparation. Regional shoots such as a coffee farm
            in Kafa add travel days and local permissions, so start those earlier.
          </p>
        </div>
      </section>

      {/* ── STORY IDEAS ── */}
      <section aria-labelledby="stories" className="bg-warm py-16 sm:py-20">
        <div className={wrap}>
          <h2 id="stories" className={`${h2} mb-4 max-w-[640px]`}>Three Ethiopian stories to investigate</h2>
          <p className="text-[14px] font-light text-steel leading-[1.8] max-w-[680px] mb-10">
            These are starting points for research. We check each location and ask people whether they want to take
            part before proposing a shoot.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STORIES.map((s) => (
              <article key={s.title} className="bg-cream border border-black/[0.06] rounded-[4px] p-6 sm:p-7 flex flex-col">
                <p className="text-[10px] font-medium text-ember-ink tracking-[0.12em] uppercase mb-3">{s.place}</p>
                <h3 className="font-serif text-[21px] font-light text-ink leading-[1.3] mb-3">{s.title}</h3>
                <p className="text-[14px] font-light text-steel leading-[1.8]">{s.body}</p>
              </article>
            ))}
          </div>

          <p className="text-[13px] font-light text-stone italic mt-6">
            Research proposals only. No contributor, location or access is reserved.
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-[14px] font-light">
            <li>
              <Link href="/blog/climate-stories-to-film-in-ethiopia" className={inlineLink}>
                Seven climate stories to film in Ethiopia
              </Link>
            </li>
            <li>
              <Link href="/what-to-film-in-ethiopia" className={inlineLink}>
                Explore other filming locations in Ethiopia
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* ── ACCESS ── */}
      <section aria-labelledby="badge" className="bg-cream py-16 sm:py-20">
        <div className={wrap}>
          <h2 id="badge" className={`${h2} mb-10`}>What does a COP32 badge cover?</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 max-w-[1000px]">
            <div>
              <h3 className="font-serif text-[22px] font-light text-ink leading-[1.25] mb-3">Conference access</h3>
              <p className="text-[14px] font-light text-steel leading-[1.8]">
                If your work takes you inside the conference, check the UNFCCC’s{' '}
                <a href="https://unfccc.int/about-us/press-and-media" target="_blank" rel="noopener noreferrer" className={inlineLink}>
                  current press guidance
                </a>{' '}
                and the rules for your role. A delegation’s communications team may follow a different process from a
                newsroom. We cannot obtain a badge on your behalf.
              </p>
            </div>
            <div>
              <h3 className="font-serif text-[22px] font-light text-ink leading-[1.25] mb-3">Filming elsewhere in Ethiopia</h3>
              <p className="text-[14px] font-light text-steel leading-[1.8]">
                A conference badge does not settle permission to film elsewhere. We can check the proposed shoot with
                the relevant authorities and location owners, discuss consent with contributors and help prepare your{' '}
                <Link href="/customs-clearance-film-equipment-ethiopia" className={inlineLink}>
                  equipment list for customs review
                </Link>
                .
              </p>
            </div>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-3 mt-10 text-[13px] font-light">
            <li>
              <Link href="/blog/cop32-accreditation-vs-filming-permission-ethiopia" className={inlineLink}>
                Guide: COP32 accreditation vs filming permission
              </Link>
            </li>
            <li><Link href="/filming-permits-ethiopia" className={inlineLink}>Filming permits in Ethiopia</Link></li>
            <li>
              <a href="https://unfccc.int/about-us/press-and-media/frequently-asked-questions-faqs-on-media-accreditation" target="_blank" rel="noopener noreferrer" className={inlineLink}>
                UNFCCC media accreditation questions
              </a>
            </li>
            <li>
              <a href="https://www.ema.gov.et/en" target="_blank" rel="noopener noreferrer" className={inlineLink}>
                Ethiopian Media Authority
              </a>
            </li>
          </ul>
        </div>
      </section>

      {/* ── PROOF ── */}
      <section aria-labelledby="fieldwork" className="bg-[#EDEBE5] py-14 sm:py-16">
        <div className={wrap}>
          <div className="max-w-[760px]">
            <h2 id="fieldwork" className={`${h2} mb-5`}>Previous fieldwork in Ethiopia</h2>
            <p className="text-[14px] font-light text-steel leading-[1.8] mb-5">
              At international conferences in Addis Ababa, our crews supported the Global Green Growth Institute and the
              African Group of Negotiators at the Second Africa Climate Summit (September 2025), and Bloom Public Health
              and Institut Pasteur de Dakar at the 5th International Conference on Public Health in Africa (November 2026).
            </p>
            <p className="text-[14px] font-light text-steel leading-[1.8] mb-5">
              In Afar, our team coordinated remote transport and camp logistics for a visiting production. On the Omo
              River, we worked with Dassanech community leaders on consent and filming arrangements for a documentary
              about the Dimi ceremony. These were separate assignments before COP32.
            </p>
            <ul className="flex flex-wrap gap-x-6 gap-y-3 text-[14px] font-light">
              <li>
                <Link href="/blog/filming-international-conferences-addis-ababa" className={inlineLink}>
                  Lessons from filming ACS2 and CPHIA 2026
                </Link>
              </li>
              <li>
                <Link href="/case-studies" className={inlineLink}>
                  See selected production case studies
                </Link>
              </li>
            </ul>
          </div>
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
            <h3 id="related" className="text-[11px] font-medium text-stone tracking-[0.12em] uppercase mb-3">Related production services</h3>
            <ul className="flex flex-wrap gap-2">
              {RELATED.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="inline-block text-[13px] font-light text-steel border border-black/[0.12] px-3 py-1.5 rounded-[2px] hover:border-ink hover:text-ink transition-colors">
                    {r.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <p className="text-[12px] font-light text-stone mt-10">
            Reviewed by Metti, CEO, on <time dateTime={REVIEWED_ISO}>{REVIEWED_LABEL}</time>. Conference
            details come from the UNFCCC and can change; check the official pages linked above before you travel.
          </p>
        </div>
      </section>

      {/* ── CLOSING ACTION ── */}
      <section aria-labelledby="edit" className="bg-ash py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.025) 1px,transparent 1px)', backgroundSize: '48px 48px' }} aria-hidden="true" />
        <div className={`relative z-10 ${wrap}`}>
          <div className="max-w-[600px]">
            <h2 id="edit" className="font-serif font-light text-white text-display-md italic leading-[1.2] mb-4">
              What has to be in the edit?
            </h2>
            <p className="text-[15px] font-light text-white/80 leading-[1.8] mb-8">
              Share the essential scene, your filming window, crew size, locations and delivery deadline. We’ll tell you
              what looks workable, what still needs checking and what we need to prepare a quote.
            </p>
            <BriefLink placement="closing" />
          </div>
        </div>
      </section>
    </div>
  )
}
