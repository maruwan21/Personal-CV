import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { journey } from '../data.js'

export default function Journey() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.7', 'end 0.6'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 26 })

  return (
    <section className="journey" id="perjalanan">
      <div className="wrap section split">
        <h2>Perjalanan karier</h2>
        <ol ref={ref}>
          <span className="rail" aria-hidden="true">
            <motion.span style={{ scaleY }} />
          </span>
          {journey.map((j) => (
            <li key={j.place}>
              <motion.span
                className="pin"
                aria-hidden="true"
                initial={{ scale: 0.4, backgroundColor: '#070b16' }}
                whileInView={{ scale: 1, backgroundColor: '#35d6f5' }}
                viewport={{ margin: '0px 0px -35% 0px', once: true }}
              />
              <p className="period">{j.period}</p>
              <h3>{j.role}</h3>
              <p className="place">{j.place}</p>
              <p>{j.note}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
