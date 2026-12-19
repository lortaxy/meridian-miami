import { Gem, MapPin, Building2, UserRound } from 'lucide-react'
import Reveal from './Reveal'
import { WHY } from '../data/content'

const ICONS = { Gem, MapPin, Building2, UserRound }

export default function WhyUs() {
  return (
    <section className="section">
      <div className="wrap">
        <Reveal className="mb-12 md:mb-20"><h2 className="max-w-[11em] text-[clamp(36px,5.2vw,68px)]">Why Families Choose Meridian.</h2></Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {WHY.map(([icon, title, text], i) => {
            const Icon = ICONS[icon]
            return (
              <Reveal key={title} delay={i * 0.08} className="rounded-md bg-gradient-to-br from-white/75 to-white/30 p-7 pb-9 shadow-[0_22px_50px_-30px_rgba(22,21,19,.35)] backdrop-blur-xl hover:!-translate-y-1.5">
                <Icon size={30} strokeWidth={1.4} className="mb-8 text-champagne lg:mb-14" />
                <h3 className="mb-3 text-[27px]">{title}</h3>
                <p className="text-[14.5px]">{text}</p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
