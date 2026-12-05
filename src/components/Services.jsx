import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { services } from '../data.js'

export default function Services() {
  const [open, setOpen] = useState(0)

  return (
    <section className="services" id="keahlian">
      <div className="wrap section split">
        <h2>Keahlian</h2>
        <ul>
          {services.map((s, i) => {
            const isOpen = open === i
            return (
              <li key={s.title} className={isOpen ? 'is-open' : ''}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`keahlian-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    {s.title}
                    <span className="plus" aria-hidden="true" />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`keahlian-${i}`}
                      className="collapse"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="service-body">
                        <p>{s.body}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
