import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './Products.css'

const Products = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  const features = [
    {
      icon: '📱',
      title: 'QR Code Generation',
      description: 'Generate unique QR codes for each table instantly',
    },
    {
      icon: '🍽️',
      title: 'Digital Menu Creation',
      description: 'Create and manage beautiful digital menus with ease',
    },
    {
      icon: '💳',
      title: 'Instant Ordering',
      description: 'Customers can place orders directly from their phones',
    },
    {
      icon: '📊',
      title: 'Subscription Plans',
      description: 'Flexible subscription plans for hotel owners',
    },
  ]

  const steps = [
    { number: '1', text: 'Hotel owner subscribes and logs in' },
    { number: '2', text: 'Create digital menu with items and prices' },
    { number: '3', text: 'Generate QR codes for tables' },
    { number: '4', text: 'Customers scan QR and place orders' },
  ]

  return (
    <section id="products" className="products">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Our <span className="gradient-text">Products</span>
          </h2>
          <p className="section-subtitle">
            Innovative solutions designed to transform your business operations
          </p>
        </div>

        <div className="product-showcase">
          <motion.div
            className="product-main"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="product-card glass glow-mint">
                <div className="product-header">
                  <motion.div
                    className="product-logo-container"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                  >
                    <img 
                      src="/logo3.png" 
                      alt="MintX Solution Logo" 
                      className="product-logo"
                      loading="lazy"
                    />
                  </motion.div>
                </div>
                <p className="product-description">
                  <strong>MintxQr</strong> is a smart digital menu and QR ordering system for hotels and restaurants.
                  Hotel owners can log in with a subscription plan, create digital menus, and generate QR codes.
                  Customers can scan the QR from their table and place orders instantly.
                </p>
                <div className="product-highlights">
                  <div className="highlight-item">
                    <span className="highlight-icon">✨</span>
                    <span>Streamline restaurant operations</span>
                  </div>
                  <div className="highlight-item">
                    <span className="highlight-icon">⚡</span>
                    <span>Instant order processing</span>
                  </div>
                  <div className="highlight-item">
                    <span className="highlight-icon">📱</span>
                    <span>Mobile-friendly interface</span>
                  </div>
                </div>
                <motion.a
                  href="https://mintxqr.site"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="product-link-btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>Visit MintxQr Website</span>
                  <motion.svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    initial={{ x: 0 }}
                    whileHover={{ x: 5 }}
                  >
                    <path d="M7 17L17 7M7 7h10v10" strokeLinecap="round" strokeLinejoin="round" />
                  </motion.svg>
                </motion.a>
              </div>
          </motion.div>

          <motion.div
            className="product-features"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h4 className="features-title">Key Features</h4>
            <div className="features-grid">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <div className="feature-item glass">
                    <div className="feature-icon">{feature.icon}</div>
                    <h5 className="feature-title">{feature.title}</h5>
                    <p className="feature-description">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="product-flow"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <h4 className="flow-title">How It Works</h4>
            <div className="flow-steps">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  className="flow-step"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 + index * 0.15 }}
                >
                  <motion.div
                    className="step-number"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    {step.number}
                  </motion.div>
                  <p className="step-text">{step.text}</p>
                  {index < steps.length - 1 && (
                    <motion.div
                      className="step-arrow"
                      initial={{ opacity: 0 }}
                      animate={isInView ? { opacity: 1 } : {}}
                      transition={{ delay: 1 + index * 0.15 }}
                    >
                      ↓
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Products

