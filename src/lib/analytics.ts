// Sends an event to the Google Analytics tag that the site already loads.
// Does nothing if the tag is missing or blocked. Never pass personal details
// or anything a visitor typed.
type Gtag = (command: 'event', name: string, params?: Record<string, string>) => void

export function trackEvent(name: string, params?: Record<string, string>) {
  if (typeof window === 'undefined') return
  const gtag = (window as unknown as { gtag?: Gtag }).gtag
  if (typeof gtag !== 'function') return
  try {
    gtag('event', name, params)
  } catch {
    /* analytics must never break the page */
  }
}
