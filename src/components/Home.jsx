import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { FiGithub, FiLinkedin, FiMail, FiDownload } from 'react-icons/fi'
import { personal } from '../data/resume'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
})

export default function Home() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden section-padding"
    >
      {/* Gradient background blobs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
      </div>

      <div className="max-w-4xl mx-auto text-center">
        <motion.p {...fadeUp(0)} className="text-primary font-semibold tracking-widest uppercase text-sm mb-4">
          Welcome to my portfolio
        </motion.p>

        <motion.h1 {...fadeUp(0.1)} className="text-5xl sm:text-7xl font-extrabold mb-4">
          <span className="gradient-text">{personal.name}</span>
        </motion.h1>

        <motion.div {...fadeUp(0.2)} className="text-xl sm:text-2xl font-medium text-gray-600 dark:text-gray-300 mb-6 h-10">
          <TypeAnimation
            sequence={[
              'AI & Data Science Student', 2000,
              'Full Stack Developer', 2000,
              'Data Visualization Enthusiast', 2000,
              'ML Explorer', 2000,
            ]}
            repeat={Infinity}
            wrapper="span"
          />
        </motion.div>

        <motion.p {...fadeUp(0.3)} className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          {personal.objective}
        </motion.p>

        <motion.div {...fadeUp(0.4)} className="flex flex-wrap justify-center gap-4">
          <a
            href="/resume.pdf"
            download
            className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-full font-semibold hover:bg-primary/80 transition-all hover:scale-105 shadow-lg shadow-primary/30"
          >
            <FiDownload /> Download Resume
          </a>
          <a
            href={personal.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-6 py-3 glass rounded-full font-semibold hover:scale-105 transition-all"
          >
            <FiGithub /> GitHub
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-6 py-3 glass rounded-full font-semibold hover:scale-105 transition-all"
          >
            <FiLinkedin /> LinkedIn
          </a>
          <button
            onClick={() => scrollTo('contact')}
            className="flex items-center gap-2 px-6 py-3 border-2 border-primary text-primary rounded-full font-semibold hover:bg-primary hover:text-white transition-all hover:scale-105"
          >
            <FiMail /> Contact Me
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-16 flex justify-center"
        >
          <button
            onClick={() => scrollTo('about')}
            aria-label="Scroll down"
            className="animate-bounce text-primary"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </button>
        </motion.div>
      </div>
    </section>
  )
}
