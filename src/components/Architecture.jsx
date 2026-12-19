import Photo from './Photo'
import Reveal from './Reveal'
import { COLLAGE } from '../data/content'
import { IMG } from '../data/images'

export default function Architecture() {
  return (
    <section id="architecture" className="section bg-ink text-[#cfc8ba]">
      <div className="wrap">
        <Reveal className="mb-12 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
          <h2 className="max-w-[11em] text-[clamp(36px,5.2vw,68px)] !text-ivory">Architecture That Belongs to the Light.</h2>
          <p className="max-w-[25em]">Clean lines, generous glass and landscapes that carry the interior outdoors.</p>
        </Reveal>
        <Reveal className="grid auto-rows-[150px] grid-cols-2 gap-2.5 md:auto-rows-[clamp(130px,16vw,210px)] md:grid-cols-12 md:gap-5">
          {COLLAGE.map((c, i) => (
            <figure key={c.label} className={`group relative m-0 overflow-hidden rounded-md ${c.cls}`}>
              <Photo src={IMG.architecture[i]} scene={c.scene} alt={c.label} />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-5 pb-4 pt-11 font-serif text-[clamp(17px,1.8vw,24px)] font-medium leading-tight text-white">{c.label}</figcaption>
            </figure>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
