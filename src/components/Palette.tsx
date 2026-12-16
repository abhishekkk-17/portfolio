import { useEffect, useRef, useState } from 'react'
export type PaletteItem = { label: string; hint: string; run: () => void }
export default function Palette({ open, onClose, items }: { open: boolean; onClose: () => void; items: PaletteItem[] }) {
  const [q, setQ] = useState('')
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => { if (open) { setQ(''); setTimeout(() => input.current?.focus(), 0) } }, [open])
  useEffect(() => {
    if (!open) return
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open, onClose])
  if (!open) return null
  const list = items.filter(i => i.label.toLowerCase().includes(q.toLowerCase()))
  const go = (i: PaletteItem) => { onClose(); i.run() }
  return (
    <div className="fixed inset-0 z-50 bg-ink/40 px-4 pt-[15vh] backdrop-blur-sm" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label="Quick jump" onClick={e => e.stopPropagation()} className="mx-auto w-full max-w-lg overflow-hidden rounded-2xl border border-ink/15 bg-paper shadow-2xl dark:border-white/15 dark:bg-night">
        <input ref={input} value={q} onChange={e => setQ(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && list[0]) go(list[0]) }} placeholder="Jump to a section or action…" aria-label="Search sections and actions" className="w-full border-b border-ink/10 bg-transparent px-5 py-4 text-base dark:border-white/10" />
        <ul className="max-h-80 overflow-auto p-2">
          {list.map(i => <li key={i.label}><button onClick={() => go(i)} className="flex w-full items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-left hover:bg-accent/10 dark:hover:bg-accentSoft/10"><span>{i.label}</span><span className="text-xs text-ink/65 dark:text-white/65">{i.hint}</span></button></li>)}
          {list.length === 0 && <li className="px-3 py-4 text-sm text-ink/70 dark:text-white/70">No matches</li>}
        </ul>
      </div>
    </div>
  )
}
