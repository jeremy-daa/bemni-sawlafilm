import Link from 'next/link'

/* Modest homepage feature for the COP32 campaign page.
   Remove after 19 November 2027 (see docs/COP32-REVIEW.md). */
export function Cop32Feature() {
  return (
    <section aria-labelledby="cop32-feature" className="bg-cream border-b border-black/[0.06]">
      <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,48px)] py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-[auto_1fr_auto] gap-5 md:gap-10 md:items-center">
          <p className="text-[10px] font-medium text-ember-ink tracking-[0.16em] uppercase whitespace-nowrap">
            COP32 · Addis Ababa · 2027
          </p>
          <div>
            <h2 id="cop32-feature" className="font-serif font-light text-ink text-[24px] sm:text-[26px] leading-[1.25] mb-2">
              Covering COP32 in Addis Ababa?
            </h2>
            <p className="text-[14px] font-light text-steel leading-[1.75] max-w-[620px]">
              Start with the interview or scene you need in Ethiopia and the deadline you’re working toward.
            </p>
          </div>
          <Link
            href="/cop32-ethiopia-2027"
            className="inline-flex items-center gap-2 self-start md:self-center text-[12px] font-medium tracking-[0.08em] uppercase text-ink border border-ink/30 px-5 py-3 rounded-[2px] hover:border-ink hover:bg-ink hover:text-white transition-all duration-200"
          >
            Filming in Ethiopia during COP32
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
