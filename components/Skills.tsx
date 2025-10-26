'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  FaReact, FaNode, FaPython, FaHtml5, FaCss3Alt, FaGitAlt, 
  FaBootstrap, FaJs 
} from 'react-icons/fa'
import { 
  SiMongodb, SiExpress, SiRedux, SiFastapi, SiTypescript,
  SiTailwindcss, SiNextdotjs
} from 'react-icons/si'

export default function Skills() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const technicalSkills = [
    { name: 'React', icon: FaReact, color: '#61DAFB' },
    { name: 'Next.js', icon: SiNextdotjs, color: '#000000' },
    { name: 'JavaScript', icon: FaJs, color: '#F7DF1E' },
    { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
    { name: 'Node.js', icon: FaNode, color: '#339933' },
    { name: 'Express.js', icon: SiExpress, color: '#000000' },
    { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
    { name: 'Redux', icon: SiRedux, color: '#764ABC' },
    { name: 'Python', icon: FaPython, color: '#3776AB' },
    { name: 'FastAPI', icon: SiFastapi, color: '#009688' },
    { name: 'HTML5', icon: FaHtml5, color: '#E34F26' },
    { name: 'CSS3', icon: FaCss3Alt, color: '#1572B6' },
    { name: 'Tailwind', icon: SiTailwindcss, color: '#06B6D4' },
    { name: 'Bootstrap', icon: FaBootstrap, color: '#7952B3' },
    { name: 'Git', icon: FaGitAlt, color: '#F05032' },
  ]

  const softSkills = [
    'Attention to Detail',
    'Adaptability',
    'Time Management',
    'Teamwork',
    'Problem Solving',
    'Effective Communication',
  ]

  return (
    <section id="skills" className="min-h-screen flex items-center section-padding">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-12">
            <span className="text-accent font-mono">04.</span> Skills
          </h2>

          <div className="space-y-12">
            {/* Technical Skills */}
            <div>
              <h3 className="text-2xl font-bold text-accent mb-6">Technical Skills</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {technicalSkills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    whileHover={{ scale: 1.1, y: -10 }}
                    className="glass-effect p-6 rounded-lg flex flex-col items-center justify-center space-y-3 group cursor-pointer"
                  >
                    <skill.icon 
                      className="text-5xl transition-colors duration-300"
                      style={{ color: skill.color }}
                    />
                    <span className="text-textSecondary text-center font-medium group-hover:text-accent transition-colors">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Soft Skills */}
            <div>
              <h3 className="text-2xl font-bold text-accent mb-6">Soft Skills</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {softSkills.map((skill, index) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="glass-effect p-4 rounded-lg flex items-center space-x-3 hover:border-accent transition-all duration-300"
                  >
                    <span className="text-accent text-xl">✓</span>
                    <span className="text-textSecondary">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

