import { ArrowUp } from 'lucide-react'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <a href="#home" className="brand-mark" aria-label="Rupak Karki, back to top">
          RK<span className="accent-dot">.</span>
        </a>
        <p>
          Designed &amp; built by Rupak Karki.<br />
          Kathmandu, Nepal · © 2026
        </p>
        <a href="#home" className="back-top" data-magnetic>
          Back to top
          <ArrowUp size={15} aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
