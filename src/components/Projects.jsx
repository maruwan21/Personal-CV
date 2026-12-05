import { useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { projects } from '../data.js'

// Nama klien diambil dari data, supaya tidak tertulis di kode yang tidak terenkripsi.
const countBy = projects.reduce((n, p) => n.set(p.client, (n.get(p.client) ?? 0) + 1), new Map())
const main = [...countBy].filter(([client, n]) => client && n >= 3).map(([client]) => client)
const filters = [
  ['Semua', () => true],
  ...main.map((client) => [client.replace(/ Indonesia$/, ''), (p) => p.client === client]),
  ['Lainnya', (p) => !main.includes(p.client)],
]
const LIMIT = 8
const ease = [0.22, 1, 0.36, 1]
const keyOf = (p) => `${p.name}-${p.client}`

export default function Projects() {
  const [filter, setFilter] = useState(0)
  const [open, setOpen] = useState(null)
  const [all, setAll] = useState(false)
  const matched = projects.filter(filters[filter][1])
  const shown = all ? matched : matched.slice(0, LIMIT)

  const choose = (i) => {
    setFilter(i)
    setOpen(null)
    setAll(false)
  }

  return (
    <section className="section wrap" id="proyek">
      <div className="projects-head">
        <h2>Proyek yang sudah dikerjakan</h2>
        <div className="tabs tabs-light" role="group" aria-label="Saring berdasarkan klien">
          {filters.map(([label, match], i) => (
            <button key={label} type="button" aria-pressed={i === filter} onClick={() => choose(i)}>
              {i === filter && (
                <motion.span layoutId="filter-pill" className="tab-pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
              )}
              <span>{label} <small>{projects.filter(match).length}</small></span>
            </button>
          ))}
        </div>
      </div>

      <LayoutGroup>
        <motion.ul layout className="project-list">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((p) => {
              const key = keyOf(p)
              const isOpen = open === key
              return (
                <motion.li
                  layout="position"
                  key={key}
                  className={isOpen ? 'is-open' : ''}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 24 }}
                  transition={{ duration: 0.4, ease }}
                >
                  <button type="button" className="project-row" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : key)}>
                    <span className="project-name">
                      <strong>{p.name}</strong>
                      <span>{p.summary}</span>
                    </span>
                    <span className="project-meta">
                      <span>{p.client ?? 'Aplikasi enterprise'}</span>
                      <span>{p.role}</span>
                    </span>
                    <span className="plus" aria-hidden="true" />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        className="collapse"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease }}
                      >
                        <div className="project-detail">
                          <div>
                            <h4>Aplikasinya</h4>
                            <p>{p.detail}</p>
                          </div>
                          <div>
                            <h4>Bagian saya</h4>
                            <p>{p.work}</p>
                          </div>
                          <ul className="chips">
                            {p.tags.map((t) => <li key={t}>{t}</li>)}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.li>
              )
            })}
          </AnimatePresence>
        </motion.ul>

        {matched.length > LIMIT && (
          <motion.button layout="position" type="button" className="btn btn-outline more" onClick={() => setAll((a) => !a)}>
            {all ? 'Tampilkan lebih sedikit' : `Tampilkan ${matched.length - LIMIT} proyek lagi`}
          </motion.button>
        )}
      </LayoutGroup>
    </section>
  )
}
