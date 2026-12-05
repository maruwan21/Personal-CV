import { Suspense, lazy, useState } from 'react'
import { motion, useAnimationControls, useReducedMotion } from 'motion/react'
import { hydrate } from './data.js'
import { login, restore } from './session.js'

// Dimuat setelah data terisi.
const App = lazy(() => import('./App.jsx'))

function open(data) {
  hydrate(data)
  document.title = `${data.profile.name} | ${data.profile.role}`
  return true
}

export default function Gate() {
  const [unlocked, setUnlocked] = useState(() => {
    const saved = restore()
    return saved ? open(saved) : false
  })

  if (unlocked) {
    return (
      <Suspense fallback={null}>
        <App />
      </Suspense>
    )
  }
  return <Login onData={(data) => setUnlocked(open(data))} />
}

function Login({ onData }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const shake = useAnimationControls()
  const reduced = useReducedMotion()

  const submit = async (e) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    setBusy(true)
    setError('')
    try {
      const data = await login(form.get('user'), form.get('code'))
      if (data) return onData(data)
      setError('Username atau kode akses salah.')
      if (!reduced) shake.start({ x: [0, -12, 10, -7, 4, 0], transition: { duration: 0.45 } })
    } catch {
      setError('Tidak bisa membuka data. Buka halaman ini lewat https atau localhost.')
    }
    setBusy(false)
  }

  return (
    <main className="gate">
      <div className="grid-bg" aria-hidden="true" />
      <motion.div className="gate-in" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <motion.form className="gate-card" onSubmit={submit} animate={shake}>
          <h1>Selamat datang</h1>
          <label>
            Username
            <input name="user" autoComplete="username" autoCapitalize="none" spellCheck="false" required autoFocus />
          </label>
          <label>
            Kode akses
            <input name="code" type="password" autoComplete="current-password" required />
          </label>
          <p className="gate-error" role="alert">{error}</p>
          <button className="btn btn-primary" disabled={busy}>{busy ? 'Memeriksa...' : 'Masuk'}</button>
        </motion.form>
      </motion.div>
    </main>
  )
}
