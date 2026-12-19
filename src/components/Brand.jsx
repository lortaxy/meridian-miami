import Photo from './Photo'
import Reveal from './Reveal'
import { PILLARS } from '../data/content'
import { IMG } from '../data/images'

export default function Brand() {
  return (
    <section id="about" className="section bg-sand">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-24">
        <Reveal className="group relative aspect-[5/4] overflow-hidden rounded-md lg:aspect-[4/5]">
          <Photo src={IMG.brand} scene={3} alt="Villa terrace and pool at dusk" />
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mb-7 text-[clamp(38px,5vw,66px)]">More Than a Home. A Way of Living.</h2>
          <p>We represent a small number of houses each year, chosen because the architecture earns its place on the skyline: honest materials, deep shade, and rooms that open completely to the garden.</p>
          <p className="mt-4">Every residence in our collection is selected for light, privacy and position, from quiet Coconut Grove streets to the shoreline of Key Biscayne.</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {PILLARS.map(([t, d]) => (
              <div key={t} className="border-t border-ink/20 pt-3.5 text-sm">
                <b className="block font-serif text-[22px] font-medium text-ink">{t}</b>{d}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
