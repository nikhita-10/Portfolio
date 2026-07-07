import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { certifications } from '../data/resume'
import { FiAward, FiStar, FiCode } from 'react-icons/fi'

const achievements = [
  {
    icon: <FiAward className="text-yellow-400 text-2xl" />,
    title: 'Certified Full Stack Development Intern',
    subtitle: 'SmartIntern – 2 months',
    category: 'Certification',
  },
  {
    icon: <FiAward className="text-blue-400 text-2xl" />,
    title: 'Certified Data Science Intern',
    subtitle: 'SkillDzire – 2 months',
    category: 'Certification',
  },
  {
    icon: <FiAward className="text-purple-400 text-2xl" />,
    title: 'Certified Data Visualization Intern',
    subtitle: 'Cognifyz Technologies – 1 month',
    category: 'Certification',
  },
  {
    icon: <FiCode className="text-accent text-2xl" />,
    title: 'MERN Stack E-Commerce Platform',
    subtitle: 'Built full-stack shopping mall with JWT auth & admin dashboard',
    category: 'Project',
  },
  {
    icon: <FiStar className="text-secondary text-2xl" />,
    title: 'RFM Customer Segmentation',
    subtitle: 'Applied ML clustering for targeted marketing strategies',
    category: 'Project',
  },
]

export default function Achievements() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="achievements" className="section-padding">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl font-bold text-center mb-2">
            <span className="gradient-text">Achievements</span>
          </h2>
          <p className="text-center text-gray-500 dark:text-gray-400 mb-14">Milestones & recognitions</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((a, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="glass rounded-2xl p-6 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                {a.icon}
                <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full">{a.category}</span>
              </div>
              <h3 className="font-bold">{a.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{a.subtitle}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
