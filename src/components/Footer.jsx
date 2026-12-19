import { NAV } from '../data/content'

export default function Footer() {
  return (
    <footer className="bg-[#0f0e0d] pb-8 pt-16 text-sm text-[#a39c8d] md:pt-24">
      <div className="wrap">
        <div className="grid gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.2fr_1fr]">
          <div>
            <span className="mb-4 block font-serif text-2xl font-semibold tracking-[.14em] text-ivory">MERIDIAN</span>
            <p className="max-w-[26em]">Modern luxury villas in Miami, represented with discretion and an eye for architecture.</p>
          </div>
          <div><h4 className="mb-4 text-ivory">Explore</h4><ul className="space-y-2">{NAV.map((n) => <li key={n.href}><a className="hover:text-champagne" href={n.href}>{n.label}</a></li>)}</ul></div>
          <div><h4 className="mb-4 text-ivory">Contact</h4><ul className="space-y-2"><li>1200 Brickell Bay Drive, Miami, FL 33131</li><li>+1 (305) 555-0142</li><li>hello@meridianmiami.com</li></ul></div>
          <div><h4 className="mb-4 text-ivory">Follow</h4><ul className="space-y-2">{['Instagram', 'LinkedIn', 'Pinterest'].map((s) => <li key={s}><a className="hover:text-champagne" href="#top">{s}</a></li>)}</ul></div>
        </div>
        <div className="flex flex-col justify-between gap-3 pt-6 text-[13px] sm:flex-row">
          <span>&copy; 2026 Meridian Miami Real Estate. All rights reserved.</span>
          <span>Licensed Florida real estate broker</span>
        </div>
      </div>
    </footer>
  )
}
