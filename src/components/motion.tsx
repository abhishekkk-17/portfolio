import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'

export function useMotionOn() {
  const [on, setOn] = useState(() => document.documentElement.dataset.motion !== 'off')
  useEffect(() => {
    const el = document.documentElement
    const mo = new MutationObserver(() => setOn(el.dataset.motion !== 'off'))
    mo.observe(el, { attributes: true, attributeFilter: ['data-motion'] })
    return () => mo.disconnect()
  }, [])
  return on
}
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const introRuns = () => { try { return !sessionStorage.getItem('intro') } catch { return true } }

/* Intro curtain: counter 0 to 100, then the curtain lifts */
export function Loader({ name }: { name: string }) {
  const motion = useMotionOn()
  const [phase, setPhase] = useState<'run' | 'leave' | 'gone'>(() => (introRuns() ? 'run' : 'gone'))
  const [p, setP] = useState(0)
  useLayoutEffect(() => {
    if (phase === 'run') document.documentElement.classList.add('intro')
    else document.documentElement.classList.remove('intro')
  }, [phase])
  useEffect(() => { if (!motion) setPhase('gone') }, [motion])
  useEffect(() => {
    if (phase !== 'run') return
    let raf = 0
    const t0 = performance.now()
    const tick = (t: number) => {
      const k = clamp((t - t0) / 1500)
      setP(Math.round(k * k * (3 - 2 * k) * 100))
      if (k < 1) raf = requestAnimationFrame(tick)
      else setTimeout(() => setPhase('leave'), 250)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [phase])
  useEffect(() => {
    if (phase !== 'leave') return
    try { sessionStorage.setItem('intro', '1') } catch { /* storage unavailable */ }
    const t = setTimeout(() => setPhase('gone'), 1000)
    return () => clearTimeout(t)
  }, [phase])
  if (phase === 'gone') return null
  return (
    <div aria-hidden="true" className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#030303] p-6 text-white transition-transform duration-[900ms] ease-[cubic-bezier(.7,0,.2,1)] md:p-10" style={{ transform: phase === 'leave' ? 'translateY(-100%)' : 'none' }}>
      <p className="text-xs tracking-[0.3em] text-white/60">PORTFOLIO · {new Date().getFullYear()}</p>
      <div className="flex items-end justify-between gap-6">
        <p className="font-display text-4xl leading-none md:text-7xl">{name}</p>
        <p className="font-display text-6xl leading-none tabular-nums md:text-9xl">{String(p).padStart(2, '0')}</p>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-0.5 bg-white/10"><div className="h-full bg-accentSoft" style={{ width: `${p}%` }} /></div>
    </div>
  )
}

/* Words rise out of a mask when scrolled into view */
export function SplitWords({ text, delay = 0, className = '' }: { text: string; delay?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [seen, setSeen] = useState(false)
  const motion = useMotionOn()
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0, rootMargin: '0px 0px -8% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const show = seen || !motion
  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      {text.split(' ').map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.14em] align-bottom" style={{ marginBottom: '-0.14em' }}>
          <span className="inline-block transition-transform duration-[900ms] ease-[cubic-bezier(.2,.7,.2,1)]" style={{ transform: show ? 'none' : 'translateY(115%)', transitionDelay: `${delay + i * 70}ms` }}>{w}</span>
          {i < text.split(' ').length - 1 && ' '}
        </span>
      ))}
    </span>
  )
}

/* Marquee that speeds up with scrolling and flips direction when you scroll back up */
export function ScrollMarquee({ items, reverse = false, className = '' }: { items: string[]; reverse?: boolean; className?: string }) {
  const track = useRef<HTMLDivElement>(null)
  const motion = useMotionOn()
  const on = useRef(motion)
  on.current = motion
  useEffect(() => {
    const el = track.current
    if (!el) return
    let x = 0, last = performance.now(), lastY = window.scrollY, vel = 0, raf = 0
    const base = reverse ? 1 : -1
    const loop = (now: number) => {
      const dt = Math.min(now - last, 50); last = now
      const y = window.scrollY; vel += ((y - lastY) - vel) * 0.1; lastY = y
      if (on.current) {
        const half = el.scrollWidth / 2
        const dir = vel < -2 ? -1 : 1
        x += base * dir * 0.07 * dt * (1 + Math.abs(vel) * 0.18)
        if (half > 0) x = ((x % half) + half) % half - half
        el.style.transform = `translate3d(${x}px,0,0)`
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [reverse])
  const row = items.map((w, i) => <span key={i} className="px-6">{w}<span className="pl-12 opacity-50">✳</span></span>)
  return <div className="overflow-hidden"><div ref={track} className={`flex w-max will-change-transform ${className}`}>{row}{row}{row}{row}</div></div>
}

/* Words light up as the reader scrolls through a statement */
export function ScrollText({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const motion = useMotionOn()
  const [p, setP] = useState(0)
  const words = text.split(' ')
  useEffect(() => {
    const on = () => {
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect(), vh = window.innerHeight
      setP(clamp((vh * 0.85 - r.top) / (vh * 0.45 + r.height * 0.7)))
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on) }
  }, [])
  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      {words.map((w, i) => <span key={i} aria-hidden="true" style={{ opacity: motion ? 0.16 + 0.84 * clamp(p * (words.length + 4) - i) : 1 }}>{w}{i < words.length - 1 ? ' ' : ''}</span>)}
    </p>
  )
}

/* Gentle vertical drift as the element crosses the screen */
export function Parallax({ children, speed = 0.06, className = '' }: { children: ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const motion = useMotionOn()
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!motion) { el.style.transform = ''; return }
    let raf = 0
    const upd = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      el.style.transform = `translate3d(0,${-(r.top + r.height / 2 - window.innerHeight / 2) * speed}px,0)`
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(upd) }
    upd()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', on) }
  }, [motion, speed])
  return <div ref={ref} className={className}>{children}</div>
}

/* Heading that sharpens out of a blur as it scrolls into place */
export function BlurReveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    const upd = () => {
      raf = 0
      if (document.documentElement.dataset.motion === 'off') { el.style.filter = ''; el.style.opacity = ''; el.style.transform = ''; return }
      const r = el.getBoundingClientRect(), vh = window.innerHeight
      const p = clamp((vh * 0.92 - r.top) / (vh * 0.42))
      el.style.filter = `blur(${((1 - p) * 14).toFixed(1)}px)`
      el.style.opacity = String(0.12 + 0.88 * p)
      el.style.transform = `translate3d(0,${((1 - p) * 26).toFixed(1)}px,0)`
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(upd) }
    upd()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', on) }
  }, [])
  return <div ref={ref} className={`will-change-transform ${className}`}>{children}</div>
}
