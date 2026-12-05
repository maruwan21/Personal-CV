import { useState } from 'react'
import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import { profile } from '../data.js'

const links = [
  ['keahlian', 'Keahlian'],
  ['alur', 'Alur'],
  ['proyek', 'Proyek'],
  ['perjalanan', 'Perjalanan'],
  ['teknologi', 'Teknologi'],
]

export default function Nav() {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [solid, setSolid] = useState(false)

  useMotionValueEvent(scrollY, 'change', (y) => {
    setHidden(y > 500 && y > scrollY.getPrevious())
    setSolid(y > 40)
  })

  return (
    <motion.header
      className={`nav ${solid ? 'nav-solid' : ''}`}
      animate={{ y: hidden ? '-100%' : '0%' }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      onFocusCapture={() => setHidden(false)}
    >
      <a className="brand" href="#top">
        <span className="brand-dot" aria-hidden="true" />
        {profile.name}
      </a>
      <nav aria-label="Navigasi utama">
        {links.map(([id, label]) => (
          <a key={id} className="nav-link" href={`#${id}`}>{label}</a>
        ))}
      </nav>
    </motion.header>
  )
}
