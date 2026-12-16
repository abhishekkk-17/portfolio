import { useEffect, useRef } from 'react'

const COLS = 52, ROWS = 50, N = COLS * ROWS

function target(mode: number, i: number): [number, number, number] {
  const c = i % COLS, r = Math.floor(i / COLS)
  if (mode === 0) return [(c / (COLS - 1) - 0.5) * 2.3, 0, (r / (ROWS - 1) - 0.5) * 2.3]
  if (mode === 1) {
    const u = (c / COLS) * Math.PI * 2, v = (r / ROWS) * Math.PI * 2
    const R = 0.82, q = 0.36
    return [(R + q * Math.cos(v)) * Math.cos(u), q * Math.sin(v) * 1.1, (R + q * Math.cos(v)) * Math.sin(u)]
  }
  const y = 1 - (2 * (i + 0.5)) / N, rad = Math.sqrt(1 - y * y), th = i * 2.39996
  return [Math.cos(th) * rad * 0.98, y * 0.98, Math.sin(th) * rad * 0.98]
}

/* A cloud of points that morphs between a wave, a ring and a sphere. */
export default function PointCloud({ mode }: { mode: number }) {
  const cv = useRef<HTMLCanvasElement>(null)
  const modeRef = useRef(mode)
  modeRef.current = mode
  useEffect(() => {
    const canvas = cv.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    const pos = new Float32Array(N * 3)
    const tg = Array.from({ length: 3 }, (_, m) => Array.from({ length: N }, (_, i) => target(m, i)))
    for (let i = 0; i < N; i++) { const t = tg[0][i]; pos[i * 3] = t[0]; pos[i * 3 + 1] = t[1]; pos[i * 3 + 2] = t[2] }
    let W = 0, H = 0, dpr = 1, raf = 0, visible = true, t = 0, last = performance.now()
    let rotX = 0.95, mx = 0, my = 0, wave = 1
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = canvas.clientWidth; H = canvas.clientHeight
      canvas.width = W * dpr; canvas.height = H * dpr
    }
    resize()
    const ro = new ResizeObserver(resize); ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }); io.observe(canvas)
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      mx = ((e.clientX - r.left) / r.width - 0.5) * 2; my = ((e.clientY - r.top) / r.height - 0.5) * 2
    }
    window.addEventListener('pointermove', move)
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      if (!visible) { last = now; return }
      const off = document.documentElement.dataset.motion === 'off'
      const dt = Math.min(now - last, 50); last = now
      if (!off) t += dt / 1000
      const m = modeRef.current
      const k = off ? 1 : 1 - Math.pow(0.0025, dt / 1000)
      const wantX = m === 0 ? 0.95 : 0.35
      rotX += (wantX + my * 0.18 - rotX) * (off ? 1 : 0.06)
      wave += ((m === 0 ? 1 : 0) - wave) * (off ? 1 : 0.06)
      const rotY = m === 0 ? mx * 0.35 + t * 0.08 : t * 0.22 + mx * 0.3
      const cy = Math.cos(rotY), sy = Math.sin(rotY), cx = Math.cos(rotX), sx = Math.sin(rotX)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, W, H)
      const S = Math.min(W, H) * 0.35
      for (let i = 0; i < N; i++) {
        const tt = tg[m][i], j = i * 3
        pos[j] += (tt[0] - pos[j]) * k; pos[j + 1] += (tt[1] - pos[j + 1]) * k; pos[j + 2] += (tt[2] - pos[j + 2]) * k
        const wy = wave * (Math.sin(pos[j] * 3.1 + t * 1.3) * 0.1 + Math.cos(pos[j + 2] * 3.4 + t) * 0.1)
        let x = pos[j], y = pos[j + 1] + wy, z = pos[j + 2]
        const x1 = x * cy + z * sy, z1 = -x * sy + z * cy
        const y2 = y * cx - z1 * sx, z2 = y * sx + z1 * cx
        const p = 1 / (1 + z2 * 0.28)
        const px = W / 2 + x1 * S * p * 1.1, py = H / 2 + y2 * S * p * 1.1
        const depth = Math.min(1, Math.max(0, 0.55 - z2 * 0.4))
        ctx.globalAlpha = 0.18 + 0.7 * depth
        ctx.fillStyle = depth > 0.6 ? '#f0cfa8' : '#b98a62'
        const s = (0.9 + depth * 1.2) * p
        ctx.fillRect(px - s / 2, py - s / 2, s, s)
      }
      ctx.globalAlpha = 1
    }
    raf = requestAnimationFrame(frame)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); window.removeEventListener('pointermove', move) }
  }, [])
  return <canvas ref={cv} aria-hidden="true" className="h-full w-full" />
}
