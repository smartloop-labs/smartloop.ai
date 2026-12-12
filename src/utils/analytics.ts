// Send a GA4 event through gtag (GTM shares the same dataLayer). Safe on the
// server and when analytics is blocked: gtagFallback installs a buffering no-op.
type GtagWindow = Window & { gtag?: (...args: unknown[]) => void };

export function trackEvent(name: string, params: Record<string, string> = {}): void {
  if (typeof window === 'undefined') return;
  const w = window as GtagWindow;
  if (typeof w.gtag === 'function') w.gtag('event', name, params);
}

// Home-page call to action. Mark `cta_click` as a key event in GA4 to count it
// as a conversion; `cta_id` says which button and `cta_location` where it sits.
export function trackCta(ctaId: string, location: string, destination: string): void {
  trackEvent('cta_click', { cta_id: ctaId, cta_location: location, link_url: destination });
}
