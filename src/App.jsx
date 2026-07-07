import { lazy, Suspense } from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Footer from './components/Footer'
import ErrorBoundary from './components/ErrorBoundary'
import useDarkMode from './hooks/useDarkMode'

const About = lazy(() => import('./components/About'))
const Skills = lazy(() => import('./components/Skills'))
const Projects = lazy(() => import('./components/Projects'))
const Experience = lazy(() => import('./components/Experience'))
const Education = lazy(() => import('./components/Education'))
const Achievements = lazy(() => import('./components/Achievements'))
const Contact = lazy(() => import('./components/Contact'))

const Loader = () => (
  <div className="flex justify-center py-20">
    <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
)

export default function App() {
  const [dark, setDark] = useDarkMode()

  return (
    <ErrorBoundary>
      <div className="min-h-screen">
        <Navbar dark={dark} setDark={setDark} />
        <main>
          <Home />
          <Suspense fallback={<Loader />}>
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Education />
            <Achievements />
            <Contact />
          </Suspense>
        </main>
        <Footer />
      </div>
    </ErrorBoundary>
  )
}
