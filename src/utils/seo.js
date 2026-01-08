/**
 * SEO Utility Functions
 * Dynamic meta tag management for React SPA
 */

/**
 * Update document title
 * @param {string} title - Page title
 */
export const setTitle = (title) => {
  if (title) {
    document.title = `${title} | MintX Solutions`
  } else {
    document.title = 'MintX Solutions | Web, App & Digital Solutions Company'
  }
}

/**
 * Update meta description
 * @param {string} description - Meta description
 */
export const setMetaDescription = (description) => {
  let metaDescription = document.querySelector('meta[name="description"]')
  if (!metaDescription) {
    metaDescription = document.createElement('meta')
    metaDescription.setAttribute('name', 'description')
    document.head.appendChild(metaDescription)
  }
  metaDescription.setAttribute('content', description)
}

/**
 * Update canonical URL
 * @param {string} url - Canonical URL
 */
export const setCanonical = (url) => {
  let canonical = document.querySelector('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.setAttribute('rel', 'canonical')
    document.head.appendChild(canonical)
  }
  canonical.setAttribute('href', url)
}

/**
 * Update Open Graph tags
 * @param {Object} ogData - Open Graph data
 */
export const setOpenGraph = (ogData) => {
  const baseUrl = 'https://www.mintxsolutions.site'
  const defaults = {
    'og:type': 'website',
    'og:url': baseUrl,
    'og:title': 'MintX Solutions | Web, App & Digital Solutions Company',
    'og:description': 'Building digital experiences that grow businesses.',
    'og:image': `${baseUrl}/logo1.png`,
    'og:image:width': '1200',
    'og:image:height': '630',
    'og:image:type': 'image/png',
  }

  Object.entries({ ...defaults, ...ogData }).forEach(([property, content]) => {
    let meta = document.querySelector(`meta[property="${property}"]`)
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('property', property)
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', content)
  })
}

/**
 * Update Twitter Card tags
 * @param {Object} twitterData - Twitter Card data
 */
export const setTwitterCard = (twitterData) => {
  const baseUrl = 'https://www.mintxsolutions.site'
  const defaults = {
    'twitter:card': 'summary_large_image',
    'twitter:url': baseUrl,
    'twitter:title': 'MintX Solutions | Web, App & Digital Solutions Company',
    'twitter:description': 'Building digital experiences that grow businesses.',
    'twitter:image': `${baseUrl}/logo1.png`,
    'twitter:image:alt': 'MintX Solutions Logo',
  }

  Object.entries({ ...defaults, ...twitterData }).forEach(([property, content]) => {
    let meta = document.querySelector(`meta[property="${property}"]`)
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('property', property)
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', content)
  })
}

/**
 * Initialize SEO for a page
 * @param {Object} seoData - SEO data object
 */
export const initSEO = (seoData = {}) => {
  const {
    title,
    description,
    canonical,
    og,
    twitter,
  } = seoData

  if (title) setTitle(title)
  if (description) setMetaDescription(description)
  if (canonical) setCanonical(canonical)
  if (og) setOpenGraph(og)
  if (twitter) setTwitterCard(twitter)
}

/**
 * Add structured data (JSON-LD)
 * @param {Object} data - Structured data object
 * @param {string} id - Unique ID for the script tag
 */
export const addStructuredData = (data, id = 'structured-data') => {
  // Remove existing structured data with same ID
  const existing = document.getElementById(id)
  if (existing) {
    existing.remove()
  }

  // Add new structured data
  const script = document.createElement('script')
  script.id = id
  script.type = 'application/ld+json'
  script.textContent = JSON.stringify(data)
  document.head.appendChild(script)
}

/**
 * Track page view for analytics
 * @param {string} pagePath - Current page path
 */
export const trackPageView = (pagePath) => {
  // Google Analytics 4
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', 'GA_MEASUREMENT_ID', {
      page_path: pagePath,
    })
  }

  // Google Tag Manager
  if (typeof window !== 'undefined' && window.dataLayer) {
    window.dataLayer.push({
      event: 'page_view',
      page_path: pagePath,
    })
  }
}
