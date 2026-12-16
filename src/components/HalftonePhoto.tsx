import { useEffect, useRef } from 'react'

/* Draws the portrait as warm halftone dots on black, so it reads as a lit figure in the dark. */
export default function HalftonePhoto({ src, alt }: { src: string; alt: string }) {
  const wrap = useRef<HTMLDivElement>(null)
  const cv = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = cv.current
    if (!canvas) return
    const img = new Image()
    img.src = src
    let off: ImageData | null = null
    const SW = 560, SH = 640, SX = 170, SY = 40 // crop around head and shoulders
    const draw = () => {
      if (!off) return
      const css = canvas.clientWidth, cssH = canvas.clientHeight
      if (!css || !cssH) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = css * dpr; canvas.height = cssH * dpr
      const ctx = canvas.getContext('2d')!
      ctx.scale(dpr, dpr)
      ctx.clearRect(0, 0, css, cssH)
      const cell = css < 420 ? 3.8 : 4.8
      const cols = Math.floor(css / cell), rows = Math.floor(cssH / cell)
      const d = off.data
      const px = (x: number, y: number) => { const i = (Math.min(SH - 1, Math.max(0, y)) * SW + Math.min(SW - 1, Math.max(0, x))) * 4; return [d[i], d[i + 1], d[i + 2]] }
      const sm = (a: number, b: number, v: number) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t) }
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const u = (c + 0.5) / cols, v = (r + 0.5) / rows
        const x = Math.floor(u * SW), y = Math.floor(v * SH)
        const [R, G, B] = px(x, y)
        const [r1, g1, b1] = px(4, y), [r2, g2, b2] = px(SW - 5, y)
        const bgR = (r1 + r2) / 2, bgG = (g1 + g2) / 2, bgB = (b1 + b2) / 2
        const dist = Math.hypot(R - bgR, G - bgG, B - bgB) / 441
        const w = sm(0.07, 0.24, dist)
        if (w < 0.02) continue
        const L = (p: number[]) => (p[0] * 0.3 + p[1] * 0.59 + p[2] * 0.11) / 255
        const lum = Math.min(L([R, G, B]), L(px(x - 4, y)), L(px(x + 4, y)), L(px(x, y - 4)), L(px(x, y + 4)))
        const tone = 0.22 + 0.78 * Math.min(1, Math.max(0, (lum - 0.06) / 0.62))
        // fade at the edges so the portrait melts into the page
        const fade = sm(0, 0.16, u) * sm(0, 0.16, 1 - u) * sm(0, 0.08, v) * (1 - sm(0.55, 1, v))
        const rad = (cell / 2) * 0.95 * w * tone * (0.35 + 0.65 * fade) * 1.25
        if (rad < 0.25) continue
        const warm = Math.min(1, tone * 1.1)
        ctx.fillStyle = `rgb(${Math.round(110 + 130 * warm)},${Math.round(84 + 130 * warm)},${Math.round(66 + 130 * warm)})`
        ctx.globalAlpha = Math.min(1, 0.25 + fade)
        ctx.beginPath(); ctx.arc(c * cell + cell / 2, r * cell + cell / 2, rad, 0, 6.2832); ctx.fill()
      }
      ctx.globalAlpha = 1
    }
    img.onload = () => {
      const o = document.createElement('canvas'); o.width = SW; o.height = SH
      const octx = o.getContext('2d')!
      octx.drawImage(img, SX, SY, SW, SH, 0, 0, SW, SH)
      off = octx.getImageData(0, 0, SW, SH)
      draw()
    }
    const ro = new ResizeObserver(draw)
    ro.observe(canvas)
    return () => ro.disconnect()
  }, [src])
  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const move = (e: PointerEvent) => {
      if (document.documentElement.dataset.motion === 'off') { el.style.transform = ''; return }
      const x = e.clientX / window.innerWidth - 0.5, y = e.clientY / window.innerHeight - 0.5
      el.style.transform = `translate3d(${x * -22}px, ${y * -14}px, 0)`
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])
  return (
    <div ref={wrap} className="h-full w-full transition-transform duration-500 ease-out will-change-transform">
      <canvas ref={cv} role="img" aria-label={alt} className="fade-in h-full w-full" />
    </div>
  )
}
