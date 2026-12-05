// Mengenkripsi isi CV saat build. Browser hanya menerima data terenkripsi.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { webcrypto as crypto } from 'node:crypto'

const ID = 'virtual:vault'
const ITERATIONS = 600_000
const text = new TextEncoder()
const b64 = (bytes) => Buffer.from(bytes).toString('base64')
const random = (n) => crypto.getRandomValues(new Uint8Array(n))

function readUsers(env) {
  const users = []
  for (let i = 1; env[`CV_USER_${i}`]; i++) {
    const code = env[`CV_AUTHCODE_${i}`]
    if (!code) throw new Error(`CV_AUTHCODE_${i} belum diisi di .env`)
    users.push([env[`CV_USER_${i}`].trim().toLowerCase(), code])
  }
  if (!users.length) throw new Error('Isi CV_USER_1 dan CV_AUTHCODE_1 di .env (contoh: .env.example)')
  return users
}

async function seal(data, users) {
  const contentKey = random(32)
  const encrypt = async (key, bytes) => {
    const iv = random(12)
    const out = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, bytes)
    return { iv: b64(iv), data: b64(out) }
  }
  const aes = await crypto.subtle.importKey('raw', contentKey, 'AES-GCM', false, ['encrypt'])
  const keys = []
  for (const [user, code] of users) {
    const salt = random(16)
    const base = await crypto.subtle.importKey('raw', text.encode(`${user}\n${code}`), 'PBKDF2', false, ['deriveKey'])
    const wrapper = await crypto.subtle.deriveKey(
      { name: 'PBKDF2', hash: 'SHA-256', salt, iterations: ITERATIONS },
      base, { name: 'AES-GCM', length: 256 }, false, ['encrypt'],
    )
    keys.push({ salt: b64(salt), ...(await encrypt(wrapper, contentKey)) })
  }
  return { iterations: ITERATIONS, keys, body: await encrypt(aes, text.encode(JSON.stringify(data))) }
}

export default function vault(env) {
  let root
  return {
    name: 'cv-vault',
    configResolved(config) { root = config.root },
    resolveId: (id) => (id === ID ? `\0${ID}` : null),
    async load(id) {
      if (id !== `\0${ID}`) return null
      const source = path.resolve(root, 'private/data.js')
      const photo = path.resolve(root, 'private/foto.jpg')
      this.addWatchFile(source)
      const data = { ...(await import(`${pathToFileURL(source).href}?t=${Date.now()}`)) }
      if (fs.existsSync(photo)) {
        this.addWatchFile(photo)
        data.profile = { ...data.profile, photo: `data:image/jpeg;base64,${fs.readFileSync(photo, 'base64')}` }
      }
      return `export default ${JSON.stringify(await seal(data, readUsers(env)))}`
    },
  }
}
