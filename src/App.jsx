import { MotionConfig, motion, useScroll, useSpring } from 'motion/react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import Flows from './components/Flows.jsx'
import Projects from './components/Projects.jsx'
import Journey from './components/Journey.jsx'
import Stack from './components/Stack.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28 })

  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="progress" style={{ scaleX: progress }} />
      <Nav />
      <main>
        <Hero />
        <Services />
        <Flows />
        <Projects />
        <Journey />
        <Stack />
      </main>
      <Footer />
    </MotionConfig>
  )
}
