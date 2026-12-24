import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.motion === 'off'
function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0, rootMargin: '0px 0px -8% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, seen] as const
}
export function CountUp({ to }: { to: number }) {
  const [ref, seen] = useInView<HTMLSpanElement>()
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!seen) return
    if (reduced()) { setN(to); return }
    let raf = 0
    const t0 = performance.now()
    const tick = (t: number) => {
      const k = Math.min((t - t0) / 1200, 1)
      setN(Math.round(to * (1 - Math.pow(1 - k, 3))))
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [seen, to])
  return <span ref={ref}>{n}</span>
}
export function Tilt({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const move = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el || reduced()) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`
  }
  const leave = () => { if (ref.current) ref.current.style.transform = '' }
  return <div ref={ref} onMouseMove={move} onMouseLeave={leave} className="transition-transform duration-300 ease-out will-change-transform">{children}</div>
}
export function SlideText({ children }: { children: string }) {
  return <span className="slide"><span>{children}</span><span aria-hidden="true">{children}</span></span>
}
export function Section({ id, n, label, aside, children }: { id: string; n: string; label: string; aside?: string; children: ReactNode }) {
  const [ref, seen] = useInView<HTMLDivElement>()
  return (
    <section id={id} className="scroll-mt-20 border-t border-white/10 py-20 md:py-32">
      <div ref={ref} className={`mx-auto max-w-[1400px] px-6 transition-all duration-1000 md:px-10 ${seen ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}>
        <div className="mono mb-14 flex items-center justify-between gap-4 md:mb-20"><p className="flex items-center gap-3 text-cream/85"><span aria-hidden="true" className="h-1.5 w-1.5 bg-accent" />{n} / {label}</p>{aside && <p className="hidden text-cream/40 sm:block">{aside}</p>}</div>
        {children}
      </div>
    </section>
  )
}
export const btnPrimary = 'pill pill-solid'
export const btnGhost = 'pill'
const p = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': true } as const
export const LinkedInIcon = () => <svg {...p}><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11.5H3V9.75Zm6.5 0h3.84v1.57h.05c.54-1.01 1.85-2.07 3.8-2.07 4.06 0 4.81 2.67 4.81 6.14v5.86h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75v5.29h-4V9.75Z" /></svg>
export const GitHubIcon = () => <svg {...p}><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" /></svg>

export function Spot({ children, className = '', onClick }: { children: ReactNode; className?: string; onClick?: () => void }) {
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return <div onMouseMove={onMove} onClick={onClick} className={`spot relative overflow-hidden rounded-xl border border-ink/15 p-7 transition-colors duration-300 hover:border-accent dark:border-white/15 dark:hover:border-accentSoft ${className}`}>{children}</div>
}
export function Logo({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" className="shrink-0">
      <circle cx="24" cy="24" r="22.5" fill="none" stroke="currentColor" strokeWidth="1" />
      <circle cx="24" cy="24" r="18.5" fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="0.6" />
      <text x="24" y="31" textAnchor="middle" fontFamily="'Instrument Serif', Georgia, serif" fontStyle="italic" fontSize="21" fill="currentColor">AH</text>
      <circle cx="38.5" cy="9.5" r="2.6" className="fill-accent dark:fill-accentSoft" />
    </svg>
  )
}