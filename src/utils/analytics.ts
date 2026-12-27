import type { PostHog } from 'posthog-js'

/**
 * Optional PostHog analytics. Nothing is downloaded or sent unless a key is configured AND the visitor agrees.
 * No autocapture, no recordings, no personal details: only the named events below.
 */
export type AnalyticsEvent =
  | 'project_viewed' | 'project_gallery_opened' | 'portfolio_filtered' | 'service_opened'
  | 'space_explored' | 'contact_submitted' | 'whatsapp_clicked' | 'hero_light_changed'

const key = import.meta.env.VITE_POSTHOG_KEY as string | undefined
const host = (import.meta.env.VITE_POSTHOG_HOST as string | undefined) || 'https://eu.i.posthog.com'
const STORE = 'aakanksha-analytics'
let client: PostHog | null = null

const read = () => { try { return localStorage.getItem(STORE) } catch { return null } }
export const analyticsConfigured = Boolean(key)
export const needsConsent = () => analyticsConfigured && !read() && navigator.doNotTrack !== '1'

async function start() {
  if (!key || client) return
  try {
    const { default: posthog } = await import('posthog-js')
    posthog.init(key, { api_host: host, autocapture: false, capture_pageview: false, capture_pageleave: false, disable_session_recording: true, person_profiles: 'never', persistence: 'localStorage' })
    client = posthog
    page(location.pathname)
  } catch { /* Analytics must never affect the visit. */ }
}
export function setConsent(allow: boolean) {
  try { localStorage.setItem(STORE, allow ? 'yes' : 'no') } catch { /* private mode */ }
  if (allow) void start()
}
export function initAnalytics() {
  if (analyticsConfigured && read() === 'yes') window.setTimeout(() => void start(), 2500)
}
export const page = (path: string) => { client?.capture('$pageview', { $current_url: location.origin + path }) }
export const track = (event: AnalyticsEvent, props?: Record<string, string>) => { client?.capture(event, props) }
