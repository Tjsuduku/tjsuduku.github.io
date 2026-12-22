import { useEffect, useState } from 'react'
import phone from '../assets/hero-phone.webp'
import desktop from '../assets/hero-desktop.webp'

// What visitors see while the 3D downloads: a still of the first 3D frame, sitting exactly where the
// live scene will be. index.html paints the same picture before any script runs. When the scene has
// drawn its first frames (`ready`) the still fades out. Nothing on the page waits for the 3D.
// To refresh the stills after changing the model or the first camera shot, see docs/PIPELINE.md.
export default function LoadingScreen({ ready }: { ready: boolean }) {
  const [removed, setRemoved] = useState(false)
  useEffect(() => {
    if (!ready) return
    const t = setTimeout(() => setRemoved(true), 700)
    return () => clearTimeout(t)
  }, [ready])
  if (removed) return null
  return (
    <picture className={`loading-screen poster${ready ? ' is-hidden' : ''}`} aria-hidden="true">
      <source media="(max-width: 640px)" srcSet={phone} />
      <img src={desktop} alt="" decoding="sync" />
    </picture>
  )
}
