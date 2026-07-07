import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { education } from '../data/resume'
import { FiBookOpen } from 'react-icons/fi'

export default function Education() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="education" className="section-padding bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl font-bold text-center mb-2">
            My <span className="gradient-text">Education</span>
          </h2>
          <p className="text-center text-gray-500 dark:text-gray-400 mb-14">Academic background</p>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-purple-500 to-secondary" />

          <div className="space-y-8 pl-16">
            {education.map((e, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative"
              >
                {/* Dot */}
                <div className="absolute -left-[2.75rem] top-4 w-5 h-5 rounded-full bg-primary border-4 border-white dark:border-gray-900 shadow-lg shadow-primary/40" />

                <div className="glass rounded-2xl p-6 hover:shadow-lg hover:shadow-primary/10 transition-shadow">
                  <div className="flex items-start justify-between flex-wrap gap-2">
                    <div>
                      <h3 className="font-bold text-lg">{e.degree}</h3>
                      <p className="text-primary font-medium text-sm mt-1">{e.institution}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs glass px-3 py-1 rounded-full block mb-1">{e.year}</span>
                      <span className="text-accent font-bold text-sm">{e.score}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
