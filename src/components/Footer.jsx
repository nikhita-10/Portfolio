import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi'
import { personal } from '../data/resume'

export default function Footer() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-gray-400 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <button onClick={() => scrollTo('home')} className="text-2xl font-extrabold gradient-text">
              Nikhita Kowtharapu
            </button>
            <p className="text-sm mt-1">AI & Data Science Student</p>
          </div>

          <nav className="flex gap-6 text-sm">
            {['About', 'Skills', 'Projects', 'Experience', 'Contact'].map((l) => (
              <button key={l} onClick={() => scrollTo(l.toLowerCase())} className="hover:text-primary transition-colors">
                {l}
              </button>
            ))}
          </nav>

          <div className="flex gap-4">
            <a href={personal.github} target="_blank" rel="noreferrer" aria-label="GitHub"
              className="p-2 glass rounded-full hover:text-primary transition-colors">
              <FiGithub />
            </a>
            <a href={personal.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"
              className="p-2 glass rounded-full hover:text-primary transition-colors">
              <FiLinkedin />
            </a>
            <a href={`mailto:${personal.email}`} aria-label="Email"
              className="p-2 glass rounded-full hover:text-primary transition-colors">
              <FiMail />
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-6 text-center text-sm">
          <p className="flex items-center justify-center gap-1">
            Made with <FiHeart className="text-secondary" /> by Nikhita Kowtharapu &copy; {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  )
}
