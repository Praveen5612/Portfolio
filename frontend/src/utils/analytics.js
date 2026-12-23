import { trackingApi } from '../services/tracking.api.js'
import { API_BASE_URL } from '../services/api.js'

const VISITOR_KEY = 'pf_visitor_id'
const SESSION_KEY = 'pf_session_id'
const SESSION_START_KEY = 'pf_session_start'

let trackerStarted = false

export const getVisitorId = () => {
  let id = localStorage.getItem(VISITOR_KEY)
  if (!id) {
    id = crypto.randomUUID()
    localStorage.setItem(VISITOR_KEY, id)
  }
  return id
}

export const getSessionId = () => {
  let id = sessionStorage.getItem(SESSION_KEY)
  if (!id) {
    id = crypto.randomUUID()
    sessionStorage.setItem(SESSION_KEY, id)
    sessionStorage.setItem(SESSION_START_KEY, Date.now().toString())
  }
  return id
}

/** Sends the session-end beacon (reliable during page unload). */
const endSession = () => {
  const sessionId = sessionStorage.getItem(SESSION_KEY)
  if (!sessionId) return
  const startTime = Number(sessionStorage.getItem(SESSION_START_KEY))
  const timeSpent = startTime ? Math.round((Date.now() - startTime) / 1000) : 0
  const body = new Blob([JSON.stringify({ session_id: sessionId, time_spent: timeSpent })], { type: 'application/json' })
  navigator.sendBeacon(`${API_BASE_URL}/analytics/session-end`, body)
}

/**
 * Registers the visitor/session once per page load (safe to call repeatedly,
 * e.g. from StrictMode's double-invoked effects) and ends the session on unload.
 */
export const startTracking = () => {
  if (trackerStarted) return
  trackerStarted = true

  const params = new URLSearchParams(window.location.search)
  trackingApi
    .trackVisitorStart({
      visitor_id: getVisitorId(),
      session_id: getSessionId(),
      referrer: document.referrer,
      utm_source: params.get('utm_source') || '',
      utm_medium: params.get('utm_medium') || '',
      utm_campaign: params.get('utm_campaign') || '',
      page: window.location.pathname,
    })
    .catch(() => {})

  window.addEventListener('pagehide', endSession)
}

export const trackPage = (pagePath, pageTitle) =>
  trackingApi
    .trackPageView({
      visitor_id: getVisitorId(),
      session_id: getSessionId(),
      page_path: pagePath,
      page_title: pageTitle,
      time_on_page: 0,
    })
    .catch(() => {})

export const trackEvent = (eventType, eventData = {}, pagePath = window.location.pathname) =>
  trackingApi
    .trackEvent({
      visitor_id: getVisitorId(),
      session_id: getSessionId(),
      event_type: eventType,
      event_data: eventData,
      page_path: pagePath,
    })
    .catch(() => {})

export const trackProjectClick = (projectId, clickType = 'view') =>
  trackingApi
    .trackProjectClick({ visitor_id: getVisitorId(), project_id: projectId, click_type: clickType })
    .catch(() => {})
