'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaEnvelope, FaPhone, FaGithub, FaLinkedin } from 'react-icons/fa'

export default function Contact() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const contactInfo = [
    {
      icon: FaEnvelope,
      label: 'Email',
      value: 'mahajanvibhor8@gmail.com',
      href: 'mailto:mahajanvibhor8@gmail.com',
    },
    {
      icon: FaPhone,
      label: 'Phone',
      value: '+91 9877309271',
      href: 'tel:+919877309271',
    },
    {
      icon: FaGithub,
      label: 'GitHub',
      value: 'vibhor121',
      href: 'https://github.com/vibhor121',
    },
    {
      icon: FaLinkedin,
      label: 'LinkedIn',
      value: 'vibhor-mahajan',
      href: 'https://linkedin.com/in/vibhor-mahajan-946036283',
    },
  ]

  return (
    <section id="contact" className="min-h-screen flex items-center section-padding">
      <div className="max-w-4xl mx-auto w-full">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-accent font-mono">05.</span> Get In Touch
          </h2>

          <p className="text-xl text-textSecondary mb-12 max-w-2xl mx-auto">
            I&apos;m currently open to new opportunities and interesting projects. 
            Whether you have a question or just want to say hi, feel free to reach out!
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {contactInfo.map((item, index) => (
              <motion.a
                key={item.label}
                href={item.href}
                target={item.label === 'GitHub' || item.label === 'LinkedIn' ? '_blank' : undefined}
                rel={item.label === 'GitHub' || item.label === 'LinkedIn' ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, borderColor: '#64ffda' }}
                className="glass-effect p-6 rounded-lg flex items-center space-x-4 hover:border-accent transition-all duration-300"
              >
                <div className="text-accent text-3xl">
                  <item.icon />
                </div>
                <div className="text-left">
                  <p className="text-textSecondary text-sm">{item.label}</p>
                  <p className="text-textPrimary font-medium">{item.value}</p>
                </div>
              </motion.a>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <a
              href="mailto:mahajanvibhor8@gmail.com"
              className="inline-block px-12 py-4 border-2 border-accent text-accent rounded-md 
                       hover:bg-accent hover:bg-opacity-10 transition-all duration-300
                       font-mono text-lg"
            >
              Say Hello
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

