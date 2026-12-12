import { Database, FileZip, Monitor, ShieldCheck } from '@phosphor-icons/react'

const benefits = [
  { icon: Database, title: 'Local storage', body: 'Your notes, tags, and attachments stay on your PC.' },
  { icon: ShieldCheck, title: 'No account', body: 'Search offline, without cloud sync or telemetry.' },
  { icon: FileZip, title: 'Portable backups', body: 'Export your collection as a ZIP and restore it on another PC.' },
  { icon: Monitor, title: 'Made for Windows', body: 'Run from the system tray and choose your own shortcut.' }
]

export function PrivacyBackupSection() {
  return (
    <section id="privacy" className="layout landing-section privacy" aria-labelledby="privacy-heading">
      <div>
        <h2 id="privacy-heading">Your research stays yours.</h2>
        <p>One local folder holds your entire collection. Here’s what goes into a backup.</p>
        <pre>{`klipstash-backup.zip
  |-- vault.db
  |-- attachments/
  +-- manifest.json`}</pre>
      </div>
      <ul>
        {benefits.map(({icon: Icon, title, body}) => (
          <li key={title}><Icon size={24} /><div><strong>{title}</strong><p>{body}</p></div></li>
        ))}
      </ul>
    </section>
  )
}
