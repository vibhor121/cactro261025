'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa'

export default function Projects() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const projects = [
    {
      title: 'Masai Movies',
      description: 'Developed interactive and responsive user interfaces using HTML5, CSS3, and JavaScript to enhance movie exploration and booking experience. Implemented RESTful API calls (GET, POST, PUT, DELETE) to handle movie listings, user registration, profile updates, and booking management.',
      tech: ['JavaScript', 'HTML5', 'CSS3', 'RESTful APIs', 'Git'],
      liveLink: 'https://delicate-cucurucho-42501a.netlify.app/',
      githubLink: 'https://github.com/Sahilz9/Salesforce-Sages_084',
      highlights: [
        'Utilized mock APIs to simulate backend functionality',
        'Integrated secure user authentication',
        'Collaborated using Git for version control',
      ],
    },
    {
      title: 'Dmart E-commerce Clone',
      description: 'Built a fully responsive DMart-inspired supermarket web page with a dynamic navbar featuring location dropdown, search, and cart functionality. Implemented rotating product carousel, visually appealing product cards with "Add to Cart" options, and a popular categories section.',
      tech: ['HTML5', 'CSS3', 'Bootstrap', 'Responsive Design'],
      liveLink: 'https://syntax-saadhana-2345.netlify.app/',
      githubLink: 'https://github.com/Abdullaabdulazeez/Syntax-Saadhana-2345',
      highlights: [
        'Defined project scope and timeline',
        'Implemented responsive UI with Bootstrap',
        'Developed dynamic product carousel',
      ],
    },
  ]

  return (
    <section id="projects" className="min-h-screen flex items-center section-padding">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-12">
            <span className="text-accent font-mono">03.</span> Projects
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="glass-effect p-8 rounded-lg hover:border-accent transition-all duration-300 group"
                whileHover={{ y: -10 }}
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-textPrimary group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex space-x-4">
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-textSecondary hover:text-accent transition-colors text-xl"
                    >
                      <FaGithub />
                    </a>
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-textSecondary hover:text-accent transition-colors text-xl"
                    >
                      <FaExternalLinkAlt />
                    </a>
                  </div>
                </div>

                <p className="text-textSecondary mb-4 leading-relaxed">
                  {project.description}
                </p>

                <ul className="space-y-2 mb-4">
                  {project.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start text-textSecondary text-sm">
                      <span className="text-accent mr-2">▹</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-sm font-mono text-accent bg-accent bg-opacity-10 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

