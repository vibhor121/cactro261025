'use client'

import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa'

export default function Hero() {
  const socialLinks = [
    { icon: FaGithub, href: 'https://github.com/vibhor121', label: 'GitHub' },
    { icon: FaLinkedin, href: 'https://linkedin.com/in/vibhor-mahajan-946036283', label: 'LinkedIn' },
    { icon: FaEnvelope, href: 'mailto:mahajanvibhor8@gmail.com', label: 'Email' },
    { icon: FaPhone, href: 'tel:+919877309271', label: 'Phone' },
  ]

  return (
    <section id="home" className="min-h-screen flex items-center justify-center section-padding">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-accent font-mono"
          >
            Hi, my name is
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-6xl md:text-8xl font-bold gradient-text"
          >
            Vibhor Mahajan
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-4xl md:text-6xl font-bold text-textSecondary"
          >
            Full-Stack Web Developer
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-textSecondary max-w-2xl text-lg leading-relaxed"
          >
            Specializing in the <span className="text-accent">MERN stack</span> and building 
            responsive, user-friendly frontend interfaces. Experienced in developing efficient 
            backend APIs using <span className="text-accent">Python and FastAPI</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex space-x-6 pt-4"
          >
            {socialLinks.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, color: '#64ffda' }}
                whileTap={{ scale: 0.9 }}
                className="text-textSecondary text-3xl hover:text-accent transition-colors duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
              >
                <link.icon />
              </motion.a>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="pt-8"
          >
            <a
              href="#contact"
              className="inline-block px-8 py-4 border-2 border-accent text-accent rounded-md 
                       hover:bg-accent hover:bg-opacity-10 transition-all duration-300
                       font-mono text-lg"
            >
              Get In Touch
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

