import { useEffect, useRef, useState } from 'react'
import type { Photo } from '../content'
export default function Gallery({ title, photos, onClose, start, soon }: { title: string; photos: Photo[]; onClose: () => void; start?: number; soon?: boolean }) {
  const [sel, setSel] = useState<number | null>(start ?? null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    closeBtn.current?.focus()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [])
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { if (sel !== null) setSel(null); else onClose() }
      else if (sel !== null && e.key === 'ArrowRight') setSel((sel + 1) % photos.length)
      else if (sel !== null && e.key === 'ArrowLeft') setSel((sel - 1 + photos.length) % photos.length)
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [sel, photos.length, onClose])
  const pill = 'rounded-full border border-ink/25 px-4 py-1.5 text-sm transition-colors hover:border-accent dark:border-white/25 dark:hover:border-accentSoft'
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-ink/60 px-4 py-10 backdrop-blur-sm" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={`${title} photos`} onClick={e => e.stopPropagation()} className="mx-auto max-w-4xl rounded-2xl border border-ink/15 bg-paper p-6 dark:border-white/15 dark:bg-night md:p-8">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-3xl md:text-4xl">{title}</h3>
          <button ref={closeBtn} onClick={onClose} className={pill}>Close</button>
        </div>
        {sel === null ? (
          photos.length > 0 ? (
            <>
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {photos.map((p, i) => <li key={p.src}><button onClick={() => setSel(i)} aria-label={`Open photo: ${p.alt}`} className="group block w-full overflow-hidden rounded-lg border border-ink/10 dark:border-white/10">
                <img src={p.src} alt={p.alt} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105" /></button></li>)}
            </ul>
            {soon && <p className="mt-4 text-sm text-ink/70 dark:text-white/70">More photos coming soon.</p>}</>
          ) : (
            <div className="mt-6">
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {Array.from({ length: 6 }, (_, i) => <li key={i} className="grid aspect-[4/3] place-items-center rounded-lg border border-dashed border-ink/30 px-3 text-center text-xs text-ink/70 dark:border-white/30 dark:text-white/70">Photo to be added</li>)}
              </ul>
              <p className="mt-4 text-sm text-ink/70 dark:text-white/70">Photos from this programme are coming soon.</p>
            </div>
          )
        ) : (
          <div className="mt-6">
            <img src={photos[sel].src} alt={photos[sel].alt} className="mx-auto max-h-[68vh] w-auto max-w-full rounded-lg" />
            <p className="mt-3 text-center text-sm text-ink/75 dark:text-white/75">{photos[sel].alt} ({sel + 1} of {photos.length})</p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <button onClick={() => setSel(null)} className={pill}>All photos</button>
              <button onClick={() => setSel((sel - 1 + photos.length) % photos.length)} className={pill}>Previous</button>
              <button onClick={() => setSel((sel + 1) % photos.length)} className={pill}>Next</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
