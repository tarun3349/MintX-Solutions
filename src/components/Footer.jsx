import { motion } from 'framer-motion'
import './Footer.css'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-top">
            <motion.div
              className="footer-logo"
              whileHover={{ scale: 1.05 }}
              onClick={scrollToTop}
            >
              <img src="/logo1.png" alt="MintX Solution Logo" loading="lazy" />
            </motion.div>

            <div className="footer-center">
              <p className="footer-text">
                Building digital experiences that grow businesses.
              </p>

              <div className="footer-links">
                <a href="mailto:mintxsolution@gmail.com" className="footer-link">
                  ✉️ Email
                </a>
                <a href="tel:+919487058025" className="footer-link">
                  📞 Call
                </a>
                <a href="https://wa.me/919487058025" target="_blank" rel="noopener noreferrer" className="footer-link">
                  💬 WhatsApp
                </a>
                <a href="https://www.instagram.com/mintxsolutions?igsh=MWh1ZThybWFsdGVwOA==" target="_blank" rel="noopener noreferrer" className="footer-link">
                  📷 Instagram
                </a>
              </div>
            </div>

            <div className="footer-right">
              <div className="footer-locations">
                <p className="footer-location-label">Our Branches</p>
                <div className="footer-location-list">
                  <div className="footer-location-item">
                    <span className="location-icon">📍</span>
                    <span>Coimbatore</span>
                  </div>
                  <div className="footer-location-item">
                    <span className="location-icon">📍</span>
                    <span>Pollachi</span>
                  </div>
                  <div className="footer-location-item">
                    <span className="location-icon">📍</span>
                    <span>Salem</span>
                  </div>
                  <div className="footer-location-item">
                    <span className="location-icon">📍</span>
                    <span>Dharapuram</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} MintX Solution. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

