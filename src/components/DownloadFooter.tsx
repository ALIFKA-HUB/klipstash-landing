import { DownloadSimple } from '@phosphor-icons/react'
import { EXTERNAL_URLS } from '../types'
import { BrandMark } from './BrandMark'

export function DownloadFooter() {
  return (
    <footer className="layout landing-section">
      <h2>Ready to stash?</h2>
      <p className="subtitle">Windows 10/11 x64 · Portable .exe · No installation required</p>
      <div className="flex flex-col items-center gap-4">
        <a href={EXTERNAL_URLS.releases} className="btn-primary px-6 py-3">
          <DownloadSimple size={20} /> Download for Windows
        </a>
        <a href={EXTERNAL_URLS.repo} className="py-3 text-sm hover:underline">View on GitHub</a>
      </div>
      <div className="footer-links">
        <a href="#top" className="flex items-center gap-2 font-semibold"><BrandMark size={24} /> KlipStash</a>
        <a href={EXTERNAL_URLS.releases}>GitHub Releases</a>
        <a href={EXTERNAL_URLS.repo}>Source Repository</a>
      </div>
    </footer>
  )
}
