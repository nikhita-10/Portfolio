import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { projects } from '../data/resume'
import { FiGithub, FiExternalLink, FiChevronDown, FiChevronUp } from 'react-icons/fi'

function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass rounded-2xl overflow-hidden"
    >
      <div className="p-6">
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="text-xl font-bold">{project.title}</h3>
          <div className="flex gap-2 shrink-0">
            <a href={project.github} target="_blank" rel="noreferrer" aria-label="GitHub"
              className="p-2 glass rounded-full hover:text-primary transition-colors">
              <FiGithub />
            </a>
            <a href={project.demo} target="_blank" rel="noreferrer" aria-label="Live Demo"
              className="p-2 glass rounded-full hover:text-primary transition-colors">
              <FiExternalLink />
            </a>
          </div>
        </div>

        <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4">{project.description}</p>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((t) => (
            <span key={t} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium">{t}</span>
          ))}
        </div>

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1 text-sm text-primary font-medium hover:underline"
        >
          {expanded ? 'Show less' : 'Show more'} {expanded ? <FiChevronUp /> : <FiChevronDown />}
        </button>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 space-y-4 border-t border-white/10 pt-4">
              <div>
                <h4 className="font-semibold text-sm mb-1 text-secondary">Problem Statement</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">{project.problem}</p>
              </div>
              <div>
                <h4 className="font-semibold text-sm mb-2 text-secondary">Key Features</h4>
                <ul className="grid grid-cols-2 gap-1">
                  {project.features.map((f) => (
                    <li key={f} className="text-sm text-gray-600 dark:text-gray-300 flex items-center gap-1">
                      <span className="text-accent">✓</span> {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-sm mb-1 text-secondary">Architecture</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">{project.architecture}</p>
              </div>
              <div>
                <h4 className="font-semibold text-sm mb-1 text-secondary">Learnings</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">{project.learnings}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section-padding bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl font-bold text-center mb-2">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-center text-gray-500 dark:text-gray-400 mb-14">Things I've built</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
