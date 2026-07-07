import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { skills } from '../data/resume'

const iconEmoji = {
  Python: '🐍',
  SQL: '🗄️',
  HTML: '🌐',
  CSS: '🎨',
  MongoDB: '🍃',
  Tableau: '📊',
  'Power BI': '📈',
  'MS Excel': '📋',
  GitHub: '🐙',
  'Clear Communication': '💬',
  'Workflow Efficiency': '⚡',
}

function SkillCard({ name }) {
  return (
    <motion.div
      whileHover={{ scale: 1.08, y: -4 }}
      className="glass rounded-xl p-4 flex flex-col items-center gap-2 cursor-default"
    >
      <span className="text-3xl">{iconEmoji[name] || '🔧'}</span>
      <span className="text-xs font-semibold text-center">{name}</span>
    </motion.div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" className="section-padding">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl font-bold text-center mb-2">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-center text-gray-500 dark:text-gray-400 mb-14">Technologies I work with</p>
        </motion.div>

        <div className="space-y-10">
          {Object.entries(skills).map(([category, items], ci) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: ci * 0.1 }}
            >
              <h3 className="text-lg font-bold mb-4 text-primary">{category}</h3>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
                {items.map((skill) => (
                  <SkillCard key={skill} name={skill} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
