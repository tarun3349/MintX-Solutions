import { useEffect } from 'react'
import { initSEO, addStructuredData } from '../utils/seo'

/**
 * SEO Component for dynamic meta tag management
 * @param {Object} props - SEO configuration
 */
const SEO = ({
  title,
  description,
  canonical,
  og,
  twitter,
  structuredData,
  children,
}) => {
  useEffect(() => {
    // Initialize SEO with provided data
    initSEO({
      title,
      description,
      canonical,
      og,
      twitter,
    })

    // Add structured data if provided
    if (structuredData) {
      addStructuredData(structuredData, 'page-structured-data')
    }
  }, [title, description, canonical, og, twitter, structuredData])

  return children || null
}

export default SEO
