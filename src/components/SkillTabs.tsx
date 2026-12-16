import { useState } from 'react'
import type { skills as SkillsData } from '../content'
type Props = { groups: typeof SkillsData }
export default function SkillTabs({ groups }: Props) {
  const [i, setI] = useState(0)
  const g = groups[i]
  return (
    <div>
      <p className="mb-6 text-sm text-ink/70 dark:text-white/70">Choose a focus</p>
      <div className="grid gap-8 md:grid-cols-5 md:gap-12">
        <div role="tablist" aria-label="Skill groups" className="flex flex-row flex-wrap gap-x-6 gap-y-2 md:col-span-2 md:flex-col md:gap-2">
          {groups.map((x, n) => (
            <button key={x.group} role="tab" id={`skill-tab-${n}`} aria-selected={n === i} aria-controls="skill-panel" tabIndex={n === i ? 0 : -1}
              onClick={() => setI(n)} onMouseEnter={() => setI(n)} onFocus={() => setI(n)}
              onKeyDown={e => { if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); setI((n + 1) % groups.length) } if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); setI((n - 1 + groups.length) % groups.length) } }}
              className={`group flex items-baseline gap-4 text-left font-display text-3xl transition-all duration-300 md:text-5xl ${n === i ? 'text-ink dark:text-white md:translate-x-2' : 'text-ink/35 hover:text-ink/70 dark:text-white/35 dark:hover:text-white/70'}`}>
              <span className="text-xs text-accent dark:text-accentSoft">{String(n + 1).padStart(2, '0')}</span>{x.group}
            </button>
          ))}
        </div>
        <div role="tabpanel" id="skill-panel" aria-labelledby={`skill-tab-${i}`} key={g.group} className="rise md:col-span-3">
          <ul className="flex flex-wrap gap-3">
            {g.items.map(it => <li key={it} className="rounded-xl border border-ink/15 bg-ink/[0.04] px-6 py-4 text-xl font-medium transition-all duration-200 hover:-translate-y-1 hover:border-accent hover:bg-accent/10 dark:border-white/15 dark:bg-white/[0.06] dark:hover:border-accentSoft dark:hover:bg-accentSoft/15 md:text-2xl">{it}</li>)}
          </ul>
        </div>
      </div>
    </div>
  )
}
