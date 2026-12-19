import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV } from '../data/content'

export default function Navbar() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])
  const bar = solid && !open
    ? 'border-ink/10 bg-ivory/80 text-ink shadow-[0_10px_40px_rgba(22,21,19,.08)]'
    : 'border-white/20 bg-white/10 text-white'

  return (
    <>
      <nav className="fixed inset-x-0 top-0 z-50 pt-[calc(14px+env(safe-area-inset-top,0px))] pb-3">
        <div className="wrap">
          <div className={`flex items-center justify-between rounded-md border py-2.5 pl-5 pr-3 backdrop-blur-xl transition duration-500 sm:pl-7 ${bar}`}>
            <a href="#top" onClick={() => setOpen(false)} className="font-serif text-[22px] font-semibold tracking-[.14em] sm:text-2xl">MERIDIAN</a>
            <div className="hidden gap-9 text-sm lg:flex">
              {NAV.map((n) => <a key={n.href} href={n.href} className="opacity-85 transition hover:text-champagne hover:opacity-100">{n.label}</a>)}
            </div>
            <div className="flex items-center gap-3">
              <a href="#properties" className="btn btn-gold hidden !min-h-[42px] !px-5 !py-2.5 lg:inline-flex">Explore Properties</a>
              <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className="grid h-11 w-11 place-items-center lg:hidden">
                {open ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
              </button>
            </div>
          </div>
        </div>
      </nav>
      <div className={`fixed inset-0 z-40 flex flex-col justify-center gap-1.5 bg-ink/95 px-8 text-white backdrop-blur-xl transition duration-500 lg:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
        {NAV.map((n, i) => (
          <a key={n.href} href={n.href} onClick={() => setOpen(false)} style={{ transitionDelay: open ? `${i * 60}ms` : '0ms' }}
            className={`py-2 font-serif text-[42px] transition duration-500 ${open ? 'translate-y-0' : 'translate-y-4'}`}>{n.label}</a>
        ))}
        <a href="#properties" onClick={() => setOpen(false)} className="mt-6 text-lg text-champagne">Explore Properties</a>
      </div>
    </>
  )
}
