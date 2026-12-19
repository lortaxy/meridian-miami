import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import Photo from './Photo'
import { IMG } from '../data/images'

function Form({ placeholder }) {
  const [sent, setSent] = useState(false)
  if (sent) return <p className="mt-6">Thank you. A Meridian advisor will contact you within one business day.</p>
  const field = 'w-full rounded border border-ink/20 bg-white/60 px-4 py-3.5 text-ink placeholder:text-ink/45'
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} className="mt-6 grid gap-3">
      <input required aria-label="Full name" placeholder="Full name" className={field} />
      <input required type="email" aria-label="Email address" placeholder="Email address" className={field} />
      <textarea rows={3} aria-label="Message" placeholder={placeholder} className={field} />
      <button type="submit" className="btn btn-dark">Send enquiry</button>
    </form>
  )
}

export default function Modal({ property, onClose }) {
  useEffect(() => {
    const f = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', f)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', f); document.body.style.overflow = '' }
  }, [onClose])

  return (
    <div onClick={(e) => e.target === e.currentTarget && onClose()} className="fixed inset-0 z-[80] grid animate-fadeIn place-items-center bg-ink/60 p-5 backdrop-blur-sm">
      <div role="dialog" aria-modal="true" className="relative max-h-[92vh] w-full max-w-[920px] animate-rise overflow-auto rounded-lg bg-ivory">
        <button onClick={onClose} aria-label="Close" className="absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-ivory/85"><X size={20} strokeWidth={1.5} /></button>
        {property ? (
          <div className="grid md:grid-cols-2">
            <div className="group relative min-h-[240px]"><Photo src={IMG.properties[property.id]} scene={property.scene} alt={property.name} /></div>
            <div className="p-7 md:p-12">
              <h3 className="text-4xl">{property.name}</h3>
              <div className="text-sm text-[#6d675d]">{property.area}</div>
              <div className="my-3 font-serif text-3xl text-champagne">{property.price}</div>
              <p>{property.text}</p>
              <dl className="my-6 grid grid-cols-2 gap-4">
                {[['Bedrooms', property.beds], ['Bathrooms', property.baths], ['Interior', `${property.sqft} sq ft`]].map(([a, b]) => (
                  <div key={a}><dt className="text-xs text-[#7a7468]">{a}</dt><dd className="font-serif text-[22px] text-ink">{b}</dd></div>
                ))}
              </dl>
              <Form placeholder={`I would like a private viewing of ${property.name}.`} />
            </div>
          </div>
        ) : (
          <div className="max-w-[560px] p-7 md:p-14">
            <h3 className="mb-2.5 text-4xl">Begin a conversation</h3>
            <p>Tell us what you are looking for. We respond personally, usually the same day.</p>
            <Form placeholder="Neighbourhood, budget, timing" />
          </div>
        )}
      </div>
    </div>
  )
}
