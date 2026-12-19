import { useId, useState } from 'react'
import { scene } from '../lib/scene'

/** Fills its (relatively positioned) parent. Uses `src` when it loads, otherwise an illustrated scene. */
export default function Photo({ src, scene: k = 0, alt = '', className = '', position = 'center' }) {
  const [failed, setFailed] = useState(false)
  const id = useId().replace(/:/g, '')
  const base = 'absolute inset-0 h-full w-full transition-transform duration-[1400ms] ease-out group-hover:scale-105 ' + className

  if (src && !failed) {
    return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)}
      className={base + ' object-cover'} style={{ objectPosition: position }} />
  }
  return <div role="img" aria-label={alt} className={base + ' [&>svg]:block [&>svg]:h-full [&>svg]:w-full'}
    dangerouslySetInnerHTML={{ __html: scene(k, id) }} />
}
