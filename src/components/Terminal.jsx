import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { profile } from '../data.js'

const script = [
  ['whoami', `${profile.name.toLowerCase()}, ${profile.role.toLowerCase()}`],
  ['cat stack.txt', 'C#, .NET 8, React.js, TypeScript, SQL Server'],
  ['git log --reverse -1', `first commit: ${profile.startYear}`],
]
const total = script.reduce((n, [cmd]) => n + cmd.length + 6, 0)

export default function Terminal() {
  const reduced = useReducedMotion()
  const [tick, setTick] = useState(0)

  useEffect(() => {
    if (reduced || tick >= total) return
    const t = setTimeout(() => setTick((n) => n + 1), tick === 0 ? 900 : 55)
    return () => clearTimeout(t)
  }, [tick, reduced])

  let left = reduced ? total : tick

  return (
    <div className="terminal">
      <div className="term-bar" aria-hidden="true"><i /><i /><i /></div>
      <div className="term-body">
        {script.map(([cmd, out], i) => {
          const budget = left
          left -= cmd.length + 6
          const started = i === 0 || budget > 0
          const typed = cmd.slice(0, Math.max(0, budget))
          const finished = budget >= cmd.length + 6
          const cursor = started && (!finished || (i === script.length - 1))
          return (
            <div key={cmd} className={started ? '' : 'term-hidden'}>
              <p>
                <span className="prompt">$</span> {typed}
                {cursor && !finished && <span className="cursor" />}
              </p>
              <p className={`term-out ${finished ? '' : 'term-hidden'}`}>
                {out}
                {cursor && finished && <span className="cursor" />}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
