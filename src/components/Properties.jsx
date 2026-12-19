import { ArrowUpRight, BedDouble, Bath, Ruler } from 'lucide-react'
import Photo from './Photo'
import Reveal from './Reveal'
import { HOMES } from '../data/content'
import { IMG } from '../data/images'

export default function Properties({ onOpen }) {
  return (
    <section id="properties" className="section">
      <div className="wrap">
        <Reveal className="mb-12 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
          <h2 className="max-w-[11em] text-[clamp(36px,5.2vw,68px)]">Exceptional Homes. Extraordinary Living.</h2>
          <p className="max-w-[25em]">A curated collection of Miami&rsquo;s most distinctive contemporary residences.</p>
        </Reveal>
        <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2">
          {HOMES.map((p, i) => (
            <Reveal key={p.id} delay={(i % 2) * 0.12} className={i % 2 ? 'sm:mt-24' : ''}>
              <button onClick={() => onOpen(p)} className="group block w-full text-left">
                <div className="relative aspect-[1/1.05] overflow-hidden rounded-md shadow-[0_24px_50px_-28px_rgba(22,21,19,.5)] sm:aspect-[4/5]">
                  <Photo src={IMG.properties[p.id]} scene={p.scene} alt={p.name} />
                  <span className="glass absolute left-4 top-4 rounded-full px-3.5 py-1.5 text-xs text-white">Featured Residence</span>
                  <span className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-ivory/90 px-4 py-2.5 text-[13px] text-ink transition duration-500 [@media(hover:hover)]:translate-y-2.5 [@media(hover:hover)]:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    View Property <ArrowUpRight size={15} />
                  </span>
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h3 className="text-[clamp(26px,2.6vw,34px)]">{p.name}</h3>
                  <span className="whitespace-nowrap font-serif text-2xl text-champagne">{p.price}</span>
                </div>
                <div className="text-sm text-[#6d675d]">{p.area}</div>
                <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm">
                  <span className="flex items-center gap-1.5"><BedDouble size={16} strokeWidth={1.5} />{p.beds} beds</span>
                  <span className="flex items-center gap-1.5"><Bath size={16} strokeWidth={1.5} />{p.baths} baths</span>
                  <span className="flex items-center gap-1.5"><Ruler size={16} strokeWidth={1.5} />{p.sqft} sq ft</span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
