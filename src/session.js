import vault from 'virtual:vault'

const KEY = 'cv-session'
const VERSION = vault.body.iv // berubah setiap build
const bytes = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0))
const decrypt = (key, box) => crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(box.iv) }, key, bytes(box.data))

// Mengembalikan isi CV, atau null kalau username / kode akses salah.
export async function login(user, code) {
  const secret = new TextEncoder().encode(`${user.trim().toLowerCase()}\n${code}`)
  const base = await crypto.subtle.importKey('raw', secret, 'PBKDF2', false, ['deriveKey'])
  for (const entry of vault.keys) {
    const wrapper = await crypto.subtle.deriveKey(
      { name: 'PBKDF2', hash: 'SHA-256', salt: bytes(entry.salt), iterations: vault.iterations },
      base, { name: 'AES-GCM', length: 256 }, false, ['decrypt'],
    )
    let contentKey
    try {
      contentKey = await decrypt(wrapper, entry)
    } catch {
      continue
    }
    const aes = await crypto.subtle.importKey('raw', contentKey, 'AES-GCM', false, ['decrypt'])
    const data = JSON.parse(new TextDecoder().decode(await decrypt(aes, vault.body)))
    try { sessionStorage.setItem(KEY, JSON.stringify({ version: VERSION, data })) } catch { /* penyimpanan penuh atau diblokir */ }
    return data
  }
  return null
}

// Agar refresh di tab yang sama tidak perlu login ulang.
export function restore() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY))
    return saved?.version === VERSION ? saved.data : null
  } catch {
    return null
  }
}

export function logout() {
  sessionStorage.removeItem(KEY)
  location.replace(location.pathname)
}
