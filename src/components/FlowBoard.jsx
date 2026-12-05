import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { flows } from '../data.js'

export default function FlowBoard() {
  const ref = useRef(null)
  const visible = useInView(ref, { amount: 0.3 })
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(true)
  const flow = flows[active]
  const last = flow.steps.length // step === last berarti alur selesai
  const current = reduced ? last : step

  useEffect(() => {
    if (!visible || !playing || reduced) return
    const done = step >= last
    const timer = setTimeout(() => {
      if (done) {
        setActive((a) => (a + 1) % flows.length)
        setStep(0)
      } else {
        setStep((s) => s + 1)
      }
    }, done ? 2600 : 1400)
    return () => clearTimeout(timer)
  }, [step, last, visible, playing, reduced])

  const pick = (i) => {
    setActive(i)
    setStep(0)
  }

  return (
    <div className="board" ref={ref}>
      <div className="board-head">
        <div className="tabs" role="group" aria-label="Pilih contoh alur">
          {flows.map((f, i) => (
            <button key={f.id} type="button" aria-pressed={i === active} onClick={() => pick(i)}>
              {i === active && (
                <motion.span layoutId="tab-pill" className="tab-pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
              )}
              <span>{f.name}</span>
            </button>
          ))}
        </div>
        {!reduced && (
          <button type="button" className="play" onClick={() => setPlaying((p) => !p)}>
            {playing ? 'Jeda' : 'Putar'}
          </button>
        )}
      </div>

      <ol className="flow" key={flow.id}>
        {flow.steps.map(([title, text], i) => {
          const state = i < current ? 'done' : i === current ? 'now' : 'wait'
          return (
            <li key={title} className={`node node-${state}`}>
              <div className="track" aria-hidden="true">
                <span className="dot">
                  <svg viewBox="0 0 24 24">
                    <motion.path
                      d="M6 12.5l4 4 8-9"
                      initial={false}
                      animate={{ pathLength: state === 'done' ? 1 : 0, opacity: state === 'done' ? 1 : 0 }}
                      transition={{ duration: 0.35 }}
                    />
                  </svg>
                </span>
                {i < flow.steps.length - 1 && (
                  <span className="wire">
                    <span className="wire-fill" />
                  </span>
                )}
              </div>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          )
        })}
      </ol>

      <div className="board-foot">
        <p>
          Gambaran umum alur, sudah disederhanakan.
        </p>
        <AnimatePresence>
          {current >= last && (
            <motion.span
              className="stamp"
              initial={{ scale: 2.2, opacity: 0, rotate: -18 }}
              animate={{ scale: 1, opacity: 1, rotate: -6 }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', stiffness: 420, damping: 22 }}
            >
              Selesai
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
