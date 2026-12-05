import { useEffect, useState } from 'react'
import { animate, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { profile } from '../data.js'

const STRAP = 130 // panjang tali saat diam, px

export default function IdCard() {
  const reduced = useReducedMotion()
  const [noPhoto, setNoPhoto] = useState(!profile.photo)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const tilt = useSpring(useTransform(x, [-240, 240], [16, -16]), { stiffness: 140, damping: 9 })

  // tali mengikuti posisi kartu
  const strapLeft = useTransform([x, y], ([a, b]) => `M 118 -200 Q ${136 + a * 0.2} ${(STRAP + b) * 0.45} ${160 + a} ${STRAP + b}`)
  const strapRight = useTransform([x, y], ([a, b]) => `M 202 -200 Q ${184 + a * 0.2} ${(STRAP + b) * 0.45} ${160 + a} ${STRAP + b}`)

  const swingBack = () => {
    animate(x, 0, { type: 'spring', stiffness: 90, damping: 7 })
    animate(y, 0, { type: 'spring', stiffness: 220, damping: 13 })
  }

  useEffect(() => {
    if (reduced) return
    x.set(130)
    y.set(-120)
    const a = animate(x, 0, { type: 'spring', stiffness: 60, damping: 5, delay: 0.3 })
    const b = animate(y, 0, { type: 'spring', stiffness: 150, damping: 11, delay: 0.3 })
    return () => { a.stop(); b.stop() }
  }, [reduced, x, y])

  return (
    <div className="rig">
      <svg className="strap" viewBox="0 0 320 130" aria-hidden="true">
        <motion.path d={strapLeft} />
        <motion.path d={strapRight} />
      </svg>

      <motion.div
        className="idcard"
        style={{ x, y, rotate: tilt }}
        drag
        dragMomentum={false}
        dragConstraints={{ left: -180, right: 180, top: -60, bottom: 120 }}
        dragElastic={0.25}
        onDragEnd={swingBack}
        whileDrag={{ cursor: 'grabbing' }}
      >
        <span className="clip" aria-hidden="true" />
        <div className="photo">
          {noPhoto ? (
            <div className="photo-empty">
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="37" r="19" />
                <path d="M14 100c2-26 18-38 36-38s34 12 36 38z" />
              </svg>
              <span>Taruh foto di private/foto.jpg</span>
            </div>
          ) : (
            <img src={profile.photo} alt={`Foto ${profile.name}`} draggable="false" onError={() => setNoPhoto(true)} />
          )}
          <span className="scan" aria-hidden="true" />
        </div>
        <div className="id-info">
          <strong>{profile.name}</strong>
          <span>{profile.role}</span>
        </div>
        <div className="id-foot">
          <span className="barcode" aria-hidden="true" />
          <span className="since">Sejak {profile.startYear}</span>
        </div>
      </motion.div>
    </div>
  )
}
