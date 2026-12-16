import { useEffect, useRef } from 'react'
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const root = document.documentElement
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0, big = false
    let mag: HTMLElement | null = null
    const move = (e: PointerEvent) => {
      if (root.dataset.motion === 'off') { root.classList.remove('has-cursor'); return }
      x = e.clientX; y = e.clientY
      if (rx < -50) { rx = x; ry = y }
      root.classList.add('has-cursor')
      root.style.setProperty('--cx', `${x}px`)
      root.style.setProperty('--cy', `${y}px`)
      const t = e.target instanceof Element ? e.target : null
      big = !!t?.closest('a,button,input,textarea,label,[data-magnetic]')
      const m = t?.closest<HTMLElement>('[data-magnetic]') ?? null
      if (mag && mag !== m) mag.style.transform = ''
      if (m) {
        const r = m.getBoundingClientRect()
        m.style.transform = `translate(${(x - r.left - r.width / 2) * 0.25}px, ${(y - r.top - r.height / 2) * 0.3}px)`
      }
      mag = m
      if (dot.current) dot.current.style.transform = `translate(${x}px, ${y}px)`
    }
    let sc = 1
    let last = performance.now()
    const loop = (now: number) => {
      const k = 1 - Math.exp(-Math.max(0, now - last) / 80)
      last = now
      rx += (x - rx) * k; ry += (y - ry) * k
      sc += ((big ? 1.9 : 1) - sc) * k
      if (ring.current) ring.current.style.transform = `translate(${rx}px, ${ry}px) scale(${sc})`
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('pointermove', move)
    raf = requestAnimationFrame(loop)
    return () => { window.removeEventListener('pointermove', move); cancelAnimationFrame(raf); root.classList.remove('has-cursor') }
  }, [])
  return (<><div ref={ring} aria-hidden="true" className="cursor-ring" /><div ref={dot} aria-hidden="true" className="cursor-dot" /></>)
}
