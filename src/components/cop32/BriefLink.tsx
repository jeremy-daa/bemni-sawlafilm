'use client'

import Link from 'next/link'
import { trackEvent } from '@/lib/analytics'
import type { CampaignKey } from '@/lib/campaigns'

export const COP32_BRIEF_HREF = '/request-a-quote?campaign=cop32'
export const COP32_BRIEF_LABEL = 'Discuss your COP32 production'

/**
 * A page's one primary action. Counts a click (`<campaign>_brief_click`), never an enquiry.
 * Defaults to the COP32 campaign.
 */
export function BriefLink({
  placement,
  className,
  campaign = 'cop32',
  label = COP32_BRIEF_LABEL,
}: {
  placement: 'hero' | 'closing'
  className?: string
  campaign?: CampaignKey
  label?: string
}) {
  return (
    <Link
      href={`/request-a-quote?campaign=${campaign}`}
      onClick={() => trackEvent(`${campaign}_brief_click`, { campaign, placement })}
      className={
        className ??
        'inline-flex items-center gap-2 bg-ember text-ink text-[12px] font-medium tracking-[0.08em] uppercase px-7 py-3.5 rounded-[2px] hover:bg-ember-glow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-all duration-200 hover:-translate-y-px'
      }
    >
      {label}
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
      </svg>
    </Link>
  )
}
