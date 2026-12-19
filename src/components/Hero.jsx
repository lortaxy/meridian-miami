import { useEffect, useRef } from 'react'
import Photo from './Photo'
import { IMG } from '../data/images'

export default function Hero() {
  const bg = useRef(null)
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const f = () => { if (bg.current && window.scrollY < window.innerHeight) bg.current.style.transform = `translateY(${window.scrollY * 0.18}px)` }
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <header id="top" className="relative flex min-h-[100svh] items-end overflow-hidden pb-24 pt-36 text-white">
      <div ref={bg} className="group absolute -inset-y-[6%] inset-x-0 will-change-transform"><Photo src={IMG.hero} scene={0} alt="Contemporary villa with pool in Miami" /></div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/10 to-black/80" />
      <div className="wrap relative">
        <h1 className="max-w-[11.5em] text-[clamp(46px,8.2vw,112px)] font-normal !text-white">Where Modern Architecture Meets Miami Living.</h1>
        <p className="mb-10 mt-6 max-w-[34em] text-base text-white/90 sm:text-lg">
          Discover exceptional contemporary villas designed for those who appreciate timeless architecture, extraordinary locations, and elevated living.
        </p>
        <div className="flex flex-col gap-3.5 sm:flex-row">
          <a href="#properties" className="btn btn-gold">Explore Our Villas</a>
          <a href="#about" className="btn btn-glass">Discover Our Vision</a>
        </div>
      </div>
      <span aria-hidden className="absolute bottom-6 left-1/2 h-12 w-px animate-drip bg-gradient-to-b from-white to-transparent" />
    </header>
  )
}
