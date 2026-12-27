import type { PostHog } from 'posthog-js'
import { site } from '../data/site'

/**
 * Optional Google Analytics and PostHog. Nothing is downloaded or sent unless an ID is configured AND the visitor agrees.
 * No autocapture, no recordings, no personal details: only the named events below.
 */
export type AnalyticsEvent =
  | 'project_viewed' | 'project_gallery_opened' | 'portfolio_filtered' | 'service_opened'
  | 'space_explored' | 'contact_submitted' | 'whatsapp_clicked' | 'hero_light_changed'

const key = import.meta.env.VITE_POSTHOG_KEY as string | undefined
const host = (import.meta.env.VITE_POSTHOG_HOST as string | undefined) || 'https://eu.i.posthog.com'
const STORE = 'aakansha-analytics'
const ga = (import.meta.env.VITE_GA_ID as string | undefined) || site.googleAnalytics
let client: PostHog | null = null
let google: ((...a: unknown[]) => void) | null = null

const read = () => { try { return localStorage.getItem(STORE) } catch { return null } }
export const analyticsConfigured = Boolean(key || ga)
export const needsConsent = () => analyticsConfigured && !read() && navigator.doNotTrack !== '1'

function startGoogle() {
  if (!ga || google) return
  const w = window as unknown as { dataLayer: unknown[] }
  w.dataLayer = w.dataLayer || []
  // Google's script reads the arguments object itself, so this cannot be a rest parameter.
  google = function () { w.dataLayer.push(arguments) }
  google('js', new Date())
  google('config', ga, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false })
  const s = document.createElement('script')
  s.async = true; s.src = `https://www.googletagmanager.com/gtag/js?id=${ga}`
  document.head.append(s)
  if (!key) page(location.pathname)
}
async function start() {
  startGoogle()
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
export const page = (path: string) => {
  client?.capture('$pageview', { $current_url: location.origin + path })
  google?.('event', 'page_view', { page_location: location.origin + path, page_title: document.title })
}
export const track = (event: AnalyticsEvent, props?: Record<string, string>) => {
  client?.capture(event, props)
  google?.('event', event, props)
  if (event === 'whatsapp_clicked' || event === 'contact_submitted') google?.('event', 'generate_lead', { method: 'WhatsApp', place: props?.place ?? 'form' })
}
