interface TrackEventParams {
  page_title?: string
  page_location?: string
  event_category?: string
  event_label?: string
  value?: number
  [key: string]: any
}

interface UTMParams {
  utm_source?: string
  utm_medium?: string
  utm_campaign?: string
  utm_term?: string
  utm_content?: string
}

export function initializeAnalytics() {
  // Store UTM parameters in localStorage
  if (typeof window !== 'undefined') {
    const urlParams = new URLSearchParams(window.location.search)
    const utmParams: UTMParams = {
      utm_source: urlParams.get('utm_source') || undefined,
      utm_medium: urlParams.get('utm_medium') || undefined,
      utm_campaign: urlParams.get('utm_campaign') || undefined,
      utm_term: urlParams.get('utm_term') || undefined,
      utm_content: urlParams.get('utm_content') || undefined,
    }

    // Only store non-null values
    const cleanedParams = Object.fromEntries(
      Object.entries(utmParams).filter(([, v]) => v !== undefined)
    )

    if (Object.keys(cleanedParams).length > 0) {
      localStorage.setItem('utm_params', JSON.stringify(cleanedParams))
    }
  }
}

export function getUTMParams(): UTMParams {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('utm_params')
    return stored ? JSON.parse(stored) : {}
  }
  return {}
}

export function trackEvent(eventName: string, parameters: TrackEventParams = {}) {
  // Google Analytics 4
  if (typeof window !== 'undefined' && 'gtag' in window) {
    ;(window as any).gtag('event', eventName, {
      ...parameters,
      ...getUTMParams(),
    })
  }

  // Meta Pixel
  if (typeof window !== 'undefined' && 'fbq' in window) {
    ;(window as any).fbq('track', eventName, parameters)
  }

  // Console log for development
  if (process.env.NODE_ENV === 'development') {
    console.log('Track Event:', eventName, parameters)
  }
}

export function trackCTAClick(ctaName: string) {
  trackEvent('cta_click', {
    event_category: 'engagement',
    event_label: ctaName,
  })
}

export function trackVideoPlay(videoName: string) {
  trackEvent('video_play', {
    event_category: 'engagement',
    event_label: videoName,
  })
}

export function trackFormSubmit(formName: string, success: boolean) {
  trackEvent('form_submit', {
    event_category: 'conversion',
    event_label: formName,
    value: success ? 1 : 0,
  })
}