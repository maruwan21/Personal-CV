import { profile } from '../data.js'
import { logout } from '../session.js'

export default function Footer() {
  const channels = [
    profile.email && ['Email', `mailto:${profile.email}`],
    profile.whatsapp && ['WhatsApp', `https://wa.me/${profile.whatsapp}`],
    profile.linkedin && ['LinkedIn', profile.linkedin],
  ].filter(Boolean)

  return (
    <footer className="footer" id="kontak">
      <div className="wrap">
        <p className="footer-name">{profile.name}</p>
        <div className="footer-row">
          <p>{profile.role}</p>
          {channels.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
          <a href="#top">Kembali ke atas</a>
          <button type="button" onClick={logout}>Keluar</button>
        </div>
      </div>
    </footer>
  )
}
