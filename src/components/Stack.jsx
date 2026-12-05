import { motion } from 'motion/react'
import { stack } from '../data.js'

export default function Stack() {
  return (
    <section className="section wrap" id="teknologi">
      <h2>Teknologi yang dipakai</h2>
      <dl className="stack">
        {stack.map(([group, items]) => (
          <div key={group}>
            <dt>{group}</dt>
            <dd>
              <ul>
                {items.map((item) => (
                  <motion.li key={item} whileHover={{ y: -5, rotate: -2 }} transition={{ type: 'spring', stiffness: 500, damping: 18 }}>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
