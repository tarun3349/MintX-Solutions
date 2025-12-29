import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './Testimonials.css'

const Testimonials = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const projects = [
    {
      name: 'MintxQr',
      url: 'https://mintxqr.site',
      logo: '/qrlogo.jpeg',
    },
    {
      name: 'Sree Sai Constructions',
      url: 'https://sreesaiconstructions.vercel.app',
      logo: '/ssclogo.jpeg',
    },
    {
      name: 'KTS Aquarium & Pets',
      url: 'https://ktsaquariumandpets.in',
      logo: '/ktslogo.jpeg',
    },
    {
      name: 'R2 Gold Financial Service',
      url: 'https://r2goldfinancialservice.vercel.app',
      logo: '/r2logo.jpeg',
    },
    {
      name: 'Way To Career With Sheik',
      url: 'https://waytocareerwithsheik.vercel.app',
      logo: '/wtcslogo.png',
    },
    {
      name: 'Sri Gokulam Global Exim',
      url: 'https://srigokulamglobalexim.vercel.app',
      logo: '/gokullogo.jpeg',
    },
    {
      name: 'SR Universe Tech',
      url: 'https://sruniversetech.com',
      logo: '/srtechlogo.png',
    },
    {
      name: 'Prism Land Surveyors',
      url: 'https://www.prismlandsurveyors.in/',
      logo: '/prismlogo.png',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section id="testimonials" className="testimonials" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            🌐 Websites Developed by <span className="gradient-text">MintX Solutions</span>
          </h2>
          <p className="section-subtitle">
            Here are some of the recent projects we have completed:
          </p>
        </motion.div>

        <motion.div
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card glass glow-mint"
              >
                <div className="project-logo-container">
                  <img 
                    src={project.logo} 
                    alt={`${project.name} Logo`}
                    className="project-logo"
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      const fallback = document.createElement('div');
                        fallback.style.cssText = 'font-size: 3rem; color: var(--teal-green);';
                      fallback.textContent = '🌐';
                      e.target.parentElement.appendChild(fallback);
                    }}
                  />
                </div>
                <h3 className="project-name">{project.name}</h3>
                <div className="project-link">
                  <span>Visit Website</span>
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
                </div>
                <motion.div
                  className="project-glow"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                />
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials

