import { useEffect, useRef } from 'react'
type V = [number, number, number]
const RINGS = [
  { r: 1.22, a: 1.15, b: 0.2, sats: [0, 3.4], sp: 0.00042 },
  { r: 1.42, a: -0.6, b: 1.1, sats: [1.6], sp: -0.00031 },
  { r: 1.66, a: 0.3, b: -0.9, sats: [0.5, 4.2], sp: 0.00022 },
]
export default function OrbitGlobe() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current
    const ctx = cv?.getContext('2d')
    if (!cv || !ctx) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, raf = 0, tx = 0.5, ty = 0.5
    const mouse = { x: 0.5, y: 0.5 }
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth; h = window.innerHeight
      cv.width = w * dpr; cv.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (reduce) draw(0)
    }
    const draw = (t0: number) => {
      const frozen = reduce || document.documentElement.dataset.motion === 'off'
      const time = frozen ? 0 : t0
      ctx.clearRect(0, 0, w, h)
      tx += (mouse.x - tx) * 0.05; ty += (mouse.y - ty) * 0.05
      const sy = frozen ? 0 : window.scrollY
      const small = w < 768
      const R = small ? w * 0.5 : Math.min(w * 0.3, h * 0.42)
      const cx = small ? w * 0.5 : w * (0.74 + 0.11 * Math.cos(sy * 0.0008))
      const cy = h * 0.5 + Math.sin(sy * 0.0011) * h * 0.07
      const ry = time * 0.00012 + sy * 0.0014 + (tx - 0.5) * 0.8
      const rx = 0.42 + (ty - 0.5) * 0.5
      const dark = document.documentElement.classList.contains('dark')
      const rgb = dark ? '157,180,207' : '79,107,138'
      const base = (small ? 0.6 : 1) * (dark ? 1.45 : 1.15)
      const T = (v: V): V => {
        const c = Math.cos(ry), s = Math.sin(ry)
        const x = v[0] * c + v[2] * s, z = -v[0] * s + v[2] * c
        const c2 = Math.cos(rx), s2 = Math.sin(rx)
        return [x, v[1] * c2 - z * s2, v[1] * s2 + z * c2]
      }
      const ringPt = (r: number, a: number, b: number, th: number): V => {
        const x = r * Math.cos(th), z = r * Math.sin(th)
        const y1 = -z * Math.sin(a), z1 = z * Math.cos(a)
        return T([x * Math.cos(b) - y1 * Math.sin(b), x * Math.sin(b) + y1 * Math.cos(b), z1])
      }
      const buckets = [new Path2D(), new Path2D(), new Path2D(), new Path2D()]
      const seg = (p: V, q: V, sc: number) => {
        const k = Math.min(3, Math.max(0, Math.floor(((p[2] + q[2]) / 2 / sc + 1) * 2)))
        buckets[k].moveTo(cx + p[0] * R, cy - p[1] * R)
        buckets[k].lineTo(cx + q[0] * R, cy - q[1] * R)
      }
      const poly = (pts: V[], sc: number, close = false) => {
        for (let i = 0; i < pts.length - (close ? 0 : 1); i++) seg(pts[i], pts[(i + 1) % pts.length], sc)
      }
      const LAT = 9, LON = 12
      const nodes: V[] = []
      for (let i = 1; i <= LAT; i++) {
        const phi = -Math.PI / 2 + (i * Math.PI) / (LAT + 1)
        const pts: V[] = []
        for (let k = 0; k < 72; k++) { const l = (k / 72) * Math.PI * 2; pts.push(T([Math.cos(phi) * Math.cos(l), Math.sin(phi), Math.cos(phi) * Math.sin(l)])) }
        poly(pts, 1, true)
        for (let j = 0; j < LON; j++) { const l = (j / LON) * Math.PI * 2; nodes.push(T([Math.cos(phi) * Math.cos(l), Math.sin(phi), Math.cos(phi) * Math.sin(l)])) }
      }
      for (let j = 0; j < LON; j++) {
        const l = (j / LON) * Math.PI * 2
        const pts: V[] = []
        for (let k = 0; k <= 48; k++) { const phi = -Math.PI / 2 + (k / 48) * Math.PI; pts.push(T([Math.cos(phi) * Math.cos(l), Math.sin(phi), Math.cos(phi) * Math.sin(l)])) }
        poly(pts, 1)
      }
      for (const g of RINGS) {
        const pts: V[] = []
        for (let k = 0; k < 96; k++) pts.push(ringPt(g.r, g.a, g.b, (k / 96) * Math.PI * 2))
        poly(pts, g.r, true)
      }
      ctx.lineWidth = 1
      buckets.forEach((p, k) => { ctx.strokeStyle = `rgba(${rgb},${(0.04 + 0.07 * k) * base})`; ctx.stroke(p) })
      for (const n of nodes) {
        if (n[2] < -0.1) continue
        ctx.fillStyle = `rgba(${rgb},${(0.25 + 0.35 * n[2]) * base})`
        ctx.beginPath(); ctx.arc(cx + n[0] * R, cy - n[1] * R, 1.8, 0, Math.PI * 2); ctx.fill()
      }
      for (const g of RINGS) for (const off of g.sats) {
        const p = ringPt(g.r, g.a, g.b, off + time * g.sp)
        const sx = cx + p[0] * R, sy2 = cy - p[1] * R
        const depth = 0.65 + 0.35 * (p[2] / g.r)
        const grad = ctx.createRadialGradient(sx, sy2, 0, sx, sy2, 16 * depth)
        grad.addColorStop(0, `rgba(${rgb},0.55)`); grad.addColorStop(1, `rgba(${rgb},0)`)
        ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(sx, sy2, 16 * depth, 0, Math.PI * 2); ctx.fill()
        ctx.fillStyle = `rgba(${rgb},${0.9 * depth})`; ctx.beginPath(); ctx.arc(sx, sy2, 3 * depth, 0, Math.PI * 2); ctx.fill()
      }
    }
    const loop = (t: number) => { draw(t); raf = requestAnimationFrame(loop) }
    const onMove = (e: PointerEvent) => { mouse.x = e.clientX / window.innerWidth; mouse.y = e.clientY / window.innerHeight }
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove)
    resize()
    if (!reduce) raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); window.removeEventListener('pointermove', onMove) }
  }, [])
  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />
}
