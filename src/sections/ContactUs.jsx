import { useState } from 'react'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './ContactUs.css'

const ContactUs = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [focused, setFocused] = useState({
    name: false,
    email: false,
    message: false,
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleFocus = (field) => {
    setFocused({ ...focused, [field]: true })
  }

  const handleBlur = (field) => {
    if (!formData[field]) {
      setFocused({ ...focused, [field]: false })
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Format message for WhatsApp
    const whatsappMessage = `Hello! I'm ${formData.name}.\n\nEmail: ${formData.email}\n\nMessage: ${formData.message}`
    const encodedMessage = encodeURIComponent(whatsappMessage)
    const whatsappNumber = '919487058025' // 91 is India country code
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`
    
    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank')
    
    // Reset form
    setFormData({ name: '', email: '', message: '' })
    setFocused({ name: false, email: false, message: false })
  }

  const scrollToHome = () => {
    const element = document.getElementById('home')
    if (element) {
      const offset = 80
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset
      window.scrollTo({
        top: Math.max(0, offsetPosition),
        behavior: 'smooth'
      })
    }
  }

  return (
    <section id="contact" className="contact-us" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            Contact <span className="gradient-text">Us</span>
          </h2>
          <p className="section-subtitle">
            Get in touch with us to discuss your project
          </p>
        </motion.div>

        <motion.div
          className="contact-form-container"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <form className="contact-form glass" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                onFocus={() => handleFocus('name')}
                onBlur={() => handleBlur('name')}
                required
                className="form-input"
              />
              <label
                htmlFor="name"
                className={`form-label ${focused.name || formData.name ? 'focused' : ''}`}
              >
                Name
              </label>
            </div>

            <div className="form-group">
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onFocus={() => handleFocus('email')}
                onBlur={() => handleBlur('email')}
                required
                className="form-input"
              />
              <label
                htmlFor="email"
                className={`form-label ${focused.email || formData.email ? 'focused' : ''}`}
              >
                Email
              </label>
            </div>

            <div className="form-group">
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                onFocus={() => handleFocus('message')}
                onBlur={() => handleBlur('message')}
                required
                rows="5"
                className="form-input"
              />
              <label
                htmlFor="message"
                className={`form-label ${focused.message || formData.message ? 'focused' : ''}`}
              >
                Message
              </label>
            </div>

            <motion.button
              type="submit"
              className="btn btn-primary form-submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Send Message
            </motion.button>
          </form>
        </motion.div>

        {/* Arrow Button to Home */}
        <motion.div
          className="home-arrow-container"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <motion.button
            className="home-arrow-btn"
            onClick={scrollToHome}
            whileHover={{ scale: 1.1, y: -5 }}
            whileTap={{ scale: 0.95 }}
            animate={{
              y: [0, -10, 0]
            }}
            transition={{
              y: {
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut'
              }
            }}
            aria-label="Scroll to top"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 19V5M5 12L12 5L19 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Back to Top</span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default ContactUs

