import Photo from './Photo'
import Reveal from './Reveal'
import { IMG } from '../data/images'

export default function CTA({ onContact }) {
  return (
    <section id="contact" className="relative overflow-hidden py-28 text-center text-white md:py-44 lg:py-56">
      <div className="absolute inset-0"><Photo src={IMG.cta} scene={2} alt="Villa at night with illuminated pool" /></div>
      <div className="absolute inset-0 bg-black/50" />
      <Reveal className="wrap relative">
        <h2 className="text-[clamp(42px,7vw,96px)] font-normal !text-white">Your Miami Residence Awaits.</h2>
        <p className="mx-auto mb-9 mt-5 max-w-[30em] text-white/90">Let us help you discover a property that reflects your lifestyle and ambition.</p>
        <button onClick={onContact} className="btn btn-gold w-full sm:w-auto">Get in Touch</button>
      </Reveal>
    </section>
  )
}
