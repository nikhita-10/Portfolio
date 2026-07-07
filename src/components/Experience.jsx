import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { certifications } from '../data/resume'
import { FiAward, FiBriefcase } from 'react-icons/fi'

const internships = [
  {
    role: 'Full Stack Development Intern',
    company: 'SmartIntern',
    duration: '2 months',
    description: 'Worked on full-stack web development projects, gaining hands-on experience with modern web technologies.',
  },
  {
    role: 'Data Science Intern',
    company: 'SkillDzire',
    duration: '2 months',
    description: 'Applied data science techniques including data cleaning, EDA, and model building on real-world datasets.',
  },
  {
    role: 'Data Visualization Intern',
    company: 'Cognifyz Technologies',
    duration: '1 month',
    description: 'Created interactive dashboards and visualizations to communicate data insights effectively.',
  },
]

function TimelineItem({ item, index, icon }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex gap-4"
    >
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
          {icon}
        </div>
        <div className="w-0.5 bg-primary/20 flex-1 mt-2" />
      </div>
      <div className="glass rounded-2xl p-5 mb-6 flex-1">
        <div className="flex items-start justify-between flex-wrap gap-2">
          <div>
            <h3 className="font-bold">{item.role || item.title}</h3>
            <p className="text-primary text-sm font-medium">{item.company || item.issuer}</p>
          </div>
          <span className="text-xs glass px-3 py-1 rounded-full">{item.duration}</span>
        </div>
        {item.description && (
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">{item.description}</p>
        )}
      </div>
    </motion.div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl font-bold text-center mb-2">
            <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-center text-gray-500 dark:text-gray-400 mb-14">My professional journey</p>
        </motion.div>

        <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
          <FiBriefcase className="text-primary" /> Internships
        </h3>
        {internships.map((item, i) => (
          <TimelineItem key={i} item={item} index={i} icon={<FiBriefcase size={18} />} />
        ))}

        <h3 className="text-lg font-bold mb-6 mt-4 flex items-center gap-2">
          <FiAward className="text-primary" /> Certifications
        </h3>
        {certifications.map((item, i) => (
          <TimelineItem key={i} item={item} index={i} icon={<FiAward size={18} />} />
        ))}
      </div>
    </section>
  )
}
