// Enquiry campaigns that the quote form recognises from ?campaign=<key>.
// Only keys listed here are accepted. The email shows the fixed label, never
// the raw value from the address bar.

export interface Campaign {
  /** Fixed label shown above the form and in the enquiry email */
  label: string
  /** Guidance shown under the label; never written into the visitor's answers */
  helper: string
  datesExample: string
  regionsExample: string
}

export const CAMPAIGNS = {
  cop32: {
    label: 'COP32 Ethiopia 2027',
    helper:
      'In the brief, tell us what you need on camera, whether you plan to work inside the conference, off-site or both, and when you need the footage. If an interview is sensitive, describe the person’s role and leave out their name.',
    datesExample: 'e.g. November 2027, dates flexible',
    regionsExample: 'e.g. Addis Ababa, second location to be confirmed',
  },
  conference: {
    label: 'Summit or conference shoot',
    helper:
      'In the brief, name the conference and your organisation’s role (delegation, international organisation, NGO, media or agency), the sessions or side events you need covered, any off-site filming, and when you need the footage.',
    datesExample: 'e.g. Conference dates plus two days before',
    regionsExample: 'e.g. Addis International Convention Center, plus off-site locations',
  },
} satisfies Record<string, Campaign>

export type CampaignKey = keyof typeof CAMPAIGNS

export function campaignFor(value: unknown): { key: CampaignKey; campaign: Campaign } | null {
  if (typeof value !== 'string') return null
  if (!Object.prototype.hasOwnProperty.call(CAMPAIGNS, value)) return null
  const key = value as CampaignKey
  return { key, campaign: CAMPAIGNS[key] }
}
