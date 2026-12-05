import { motion } from 'motion/react'
import { profile } from '../data.js'
import IdCard from './IdCard.jsx'
import Terminal from './Terminal.jsx'

const lines = ['Halo,', `saya ${profile.name}.`]
const ease = [0.22, 1, 0.36, 1]

export default function Hero() {
  const follow = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - box.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - box.top}px`)
  }

  return (
    <section className="hero" id="top" onPointerMove={follow}>
      <div className="grid-bg" aria-hidden="true" />
      <div className="wrap hero-grid">
        <div>
          <h1>
            {lines.map((line, i) => (
              <span className="line-mask" key={line}>
                <motion.span
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease }}
                >
                  {line}{' '}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.45, ease }}>
            <p className="hero-lead">
              {profile.role} dengan latar belakang developer. Berkecimpung di aplikasi web
              enterprise sejak {profile.startYear}.
            </p>
            <Terminal />
            <div className="hero-actions">
              <a className="btn btn-primary" href="#proyek">Lihat proyek</a>
              <a className="btn btn-ghost" href="#perjalanan">Perjalanan karier</a>
            </div>
          </motion.div>
        </div>
        <IdCard />
      </div>
    </section>
  )
}
