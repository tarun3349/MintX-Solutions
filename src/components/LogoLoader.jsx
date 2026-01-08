import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './LogoLoader.css'

const LogoLoader = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    // Show loader for at least 1.5 seconds, then fade out
    const timer = setTimeout(() => {
      setIsVisible(false)
      // Call onComplete after fade out animation completes
      setTimeout(() => {
        if (onComplete) onComplete()
      }, 500)
    }, 1500)

    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="logo-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="logo-loader-content">
            <motion.div
              className="logo-container"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <div className="logo-shine-wrapper">
                <img 
                  src="/logo1.png" 
                  alt="MintX Solutions Logo" 
                  className="logo-image"
                  loading="eager"
                  fetchpriority="high"
                />
                <div className="shine-overlay"></div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default LogoLoader

