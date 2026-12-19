import { useEffect, useRef, useState } from 'react'

export default function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.12 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return (
    <Tag ref={ref} style={{ transitionDelay: `${delay}s` }}
      className={`transition duration-1000 ease-out motion-reduce:transform-none motion-reduce:opacity-100 ${seen ? 'translate-y-0 opacity-100' : 'translate-y-7 opacity-0'} ${className}`}>
      {children}
    </Tag>
  )
}
