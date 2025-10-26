'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaBriefcase } from 'react-icons/fa'

export default function Experience() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const experiences = [
    {
      title: 'Software Engineer in Research and Development',
      company: 'MfilterIt',
      period: 'Feb 2025 - Aug 2025',
      description: [
        'Developed Intellplus Dashboard from inception to detect online fraud, manipulation, and emerging risk trends',
        'Implemented robust API integrations to enhance data flow and system interoperability',
        'Engineered responsive web applications to optimize user experience across devices',
        'Optimized application performance for scalability and efficiency in high-traffic environments',
      ],
    },
  ]

  return (
    <section id="experience" className="min-h-screen flex items-center section-padding">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-12">
            <span className="text-accent font-mono">02.</span> Work Experience
          </h2>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="glass-effect p-8 rounded-lg hover:border-accent transition-all duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="text-accent text-3xl mt-1">
                    <FaBriefcase />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-textPrimary mb-2">
                      {exp.title}
                    </h3>
                    <p className="text-xl text-accent mb-2">{exp.company}</p>
                    <p className="text-textSecondary mb-4 font-mono">{exp.period}</p>
                    <ul className="space-y-3">
                      {exp.description.map((item, i) => (
                        <li key={i} className="flex items-start text-textSecondary">
                          <span className="text-accent mr-3 mt-1">▹</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

