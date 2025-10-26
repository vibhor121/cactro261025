'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="about" className="min-h-screen flex items-center section-padding">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-12">
            <span className="text-accent font-mono">01.</span> About Me
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6 text-textSecondary">
              <p className="text-lg leading-relaxed">
                Dynamic Full-Stack Web Developer with a focus on the MERN stack and a quick 
                grasp of new technologies. Specialized in building responsive, user-friendly 
                frontend interfaces, while also experienced in developing efficient backend 
                APIs using Python and FastAPI.
              </p>

              <p className="text-lg leading-relaxed">
                Skilled in creating scalable web applications, seamless integrations, and clean, 
                maintainable code. Strong problem-solving abilities and a collaborative mindset 
                contribute to delivering high-quality, innovative solutions.
              </p>

              <div className="pt-4">
                <h3 className="text-2xl font-bold text-accent mb-4">Education</h3>
                <div className="space-y-4">
                  <div className="glass-effect p-6 rounded-lg">
                    <h4 className="text-xl font-bold text-textPrimary">Full Stack Web Development</h4>
                    <p className="text-accent">Masai School</p>
                    <p className="text-textSecondary">Jan 2025</p>
                  </div>
                  <div className="glass-effect p-6 rounded-lg">
                    <h4 className="text-xl font-bold text-textPrimary">B.Tech in Civil Engineering</h4>
                    <p className="text-accent">Rayat Bahra Institute of Engineering and Nano-Technology</p>
                    <p className="text-textSecondary">Hoshiarpur • Jul 2017</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center">
              <motion.div
                className="relative w-full h-96 glass-effect rounded-lg overflow-hidden"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="text-6xl text-accent animate-float">
                      👨‍💻
                    </div>
                    <p className="text-2xl font-bold gradient-text">
                      Crafting Digital Experiences
                    </p>
                  </div>
                </div>
                <div className="absolute inset-0 border-2 border-accent rounded-lg transform translate-x-4 translate-y-4 -z-10"></div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

