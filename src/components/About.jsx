import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { personal, education, languages } from '../data/resume'
import { FiBookOpen, FiTarget, FiGlobe } from 'react-icons/fi'

function Section({ children, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function About() {
  return (
    <section id="about" className="section-padding bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <Section>
          <h2 className="text-4xl font-bold text-center mb-2">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-center text-gray-500 dark:text-gray-400 mb-14">Get to know me better</p>
        </Section>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Objective */}
          <Section>
            <div className="glass rounded-2xl p-8 h-full">
              <div className="flex items-center gap-3 mb-4">
                <FiTarget className="text-primary text-2xl" />
                <h3 className="text-xl font-bold">Career Objective</h3>
              </div>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{personal.objective}</p>

              <div className="mt-6 flex items-center gap-3">
                <FiGlobe className="text-primary text-xl" />
                <h4 className="font-semibold">Languages Known</h4>
              </div>
              <div className="flex gap-2 mt-3 flex-wrap">
                {languages.map((l) => (
                  <span key={l} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                    {l}
                  </span>
                ))}
              </div>
            </div>
          </Section>

          {/* Education */}
          <Section>
            <div className="glass rounded-2xl p-8 h-full">
              <div className="flex items-center gap-3 mb-6">
                <FiBookOpen className="text-primary text-2xl" />
                <h3 className="text-xl font-bold">Education</h3>
              </div>
              <div className="space-y-5">
                {education.map((e, i) => (
                  <div key={i} className="border-l-2 border-primary pl-4">
                    <p className="font-semibold text-sm">{e.degree}</p>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">{e.institution}</p>
                    <div className="flex gap-4 mt-1">
                      <span className="text-xs text-primary font-medium">{e.year}</span>
                      <span className="text-xs font-bold text-accent">{e.score}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Section>
        </div>
      </div>
    </section>
  )
}
