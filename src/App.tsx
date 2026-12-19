import { useCallback, useEffect, useState } from 'react'
import { profile, intro, about, facts, strengths, education, experience, naip, skills, projects, certificates, hobbies, type Cert, type Project } from './content'
import Contact from './components/Contact'
import Palette from './components/Palette'
import Cursor from './components/Cursor'
import Gallery from './components/Gallery'
import OrbitGlobe from './components/OrbitGlobe'
import PointCloud from './components/PointCloud'
import { SplitWords, BlurReveal, Parallax } from './components/motion'
import { Section, Spot, CountUp, SlideText, Tilt, LinkedInIcon, GitHubIcon } from './components/ui'

const nav = [['about', 'About'], ['projects', 'Projects'], ['experience', 'Internships'], ['skills', 'Skills'], ['education', 'Education'], ['naip', 'NAIP'], ['certifications', 'Certificates'], ['interests', 'Hobbies'], ['resume', 'Resume'], ['contact', 'Contact']]
const topNav = [['about', 'About'], ['projects', 'Projects'], ['experience', 'Internships'], ['certifications', 'Certificates']]
const certGroups = Array.from(certificates.reduce((m, c) => m.set(c.category, [...(m.get(c.category) ?? []), c]), new Map<string, Cert[]>()))
const stats: [number, string][] = [[experience.length, 'software internships'], [naip.length, 'national immersion programmes'], [projects.filter(p => !p.status).length, 'projects built'], [certificates.length, 'certificates and achievements']]
const certAlt = (c: Cert) => (c.image?.includes('/temp/') ? `${c.title} (temporary preview)` : `${c.title} certificate`)
const certImages = certificates.filter(c => c.image).map(c => ({ src: c.image as string, alt: certAlt(c) }))
const fmt = () => new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(new Date())
const modes = [
  { tab: 'Build', label: 'STRUCTURE', title: 'Give an idea structure.', text: 'Full-stack products, from the database to the interface, that turn real needs into working software.', link: ['Explore the projects', '#projects'] },
  { tab: 'Learn', label: 'MOMENTUM', title: 'Keep the momentum going.', text: 'Immersion programmes, internships and certifications: always learning, then applying it to something real.', link: ['Explore the learning', '#naip'] },
  { tab: 'Connect', label: 'CONSTELLATION', title: 'Bring people into the picture.', text: 'Good software is made with teams, mentors and users. I like working with people as much as with code.', link: ['Start a conversation', '#contact'] },
] as const
const steps = ['Understand the need', 'Shape the experience', 'Build the product']

function PuneTime() {
  const [t, setT] = useState(fmt())
  useEffect(() => { const i = setInterval(() => setT(fmt()), 30000); return () => clearInterval(i) }, [])
  return <span>{t}</span>
}

function Header({ openPalette, active }: { openPalette: () => void; active: string }) {
  const [open, setOpen] = useState(false)
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const on = () => { const h = document.documentElement; const max = h.scrollHeight - h.clientHeight; setProgress(max > 0 ? (h.scrollTop / max) * 100 : 0) }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <>
      <div aria-hidden="true" className="fixed left-0 top-0 z-40 h-0.5 bg-accent" style={{ width: `${progress}%` }} />
      <header className="fixed left-1/2 top-4 z-30 w-[min(1180px,calc(100%-1.5rem))] -translate-x-1/2">
        <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.045] px-5 py-3 backdrop-blur-xl">
          <a href="#top" data-magnetic aria-label="Abhishek Hule, back to top" className="font-display text-2xl leading-none">Abhishek Hule</a>
          <nav aria-label="Main" className="hidden items-center gap-2 text-sm md:flex">
            {topNav.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined} className={`rounded-lg px-3.5 py-2 transition-colors hover:text-cream ${active === id ? 'bg-white/10 text-cream' : 'text-cream/65'}`}>{label}</a>)}
            <button type="button" onClick={openPalette} aria-label="Open quick jump (Ctrl or Command K)" className="rounded-lg px-3.5 py-2 text-cream/65 transition-colors hover:text-cream">Quick jump <kbd className="mono ml-1 text-cream/40">⌘K</kbd></button>
            <a href="#contact" className="ml-2 inline-flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-4 py-2 transition-colors hover:bg-cream hover:text-black"><SlideText>Let’s talk</SlideText><span aria-hidden="true" className="arr">↗</span></a>
          </nav>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" className="rounded-lg border border-white/15 px-4 py-1.5 text-sm md:hidden">{open ? 'Close' : 'Menu'}</button>
        </div>
        <p className="mono ml-auto mt-2 flex w-fit items-center gap-2 rounded-full border border-white/10 bg-black/70 px-3 py-1.5 text-[10px] text-cream/80 backdrop-blur-md"><span className="pulse h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />Pune · <PuneTime /> IST</p>
        {open && <nav id="mobile-nav" aria-label="Mobile" className="mt-2 flex flex-col gap-1 rounded-2xl border border-white/10 bg-black/85 p-3 backdrop-blur-xl md:hidden">
          {nav.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="rounded-lg px-4 py-3 text-lg hover:bg-white/10">{label}</a>)}
        </nav>}
      </header>
    </>
  )
}

function Arrow() { return <span aria-hidden="true" className="arr">↗</span> }
const tag = 'mono rounded border border-white/12 px-2.5 py-1 text-[10px] text-cream/65'

function SkillList({ items }: { items: typeof skills }) {
  return (
    <ul className="divide-y divide-white/10 border-y border-white/10">
      {items.map((g, i) => <li key={g.group} className="grid gap-4 py-7 sm:grid-cols-[11rem_1fr] sm:items-start">
        <div><span className="mono block text-[10px] text-cream/45">{String(i + 1).padStart(2, '0')}</span><h3 className="mt-2 font-display text-3xl">{g.group}</h3></div>
        <ul className="flex flex-wrap gap-2.5 border-l-2 border-accent pl-5">{g.items.map(s => <li key={s} className="rounded-lg border border-white/12 bg-white/[0.03] px-4 py-2 text-base transition-colors hover:border-accent hover:text-accent">{s}</li>)}</ul>
      </li>)}
    </ul>
  )
}

function Feature({ p, i }: { p: Project; i: number }) {
  return (
    <article className="group grid items-end gap-8 md:grid-cols-12 md:gap-12">
      <div className="relative overflow-hidden rounded-lg border border-white/10 bg-[#0c0c0c] md:col-span-7">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Parallax speed={0.05} className="h-full w-full"><img src={p.art} alt="" aria-hidden="true" loading="lazy" className={`${p.mark ? 'art scale-[1.2] object-cover group-hover:scale-[1.28]' : 'object-contain group-hover:scale-[1.03]'} h-full w-full transition-transform duration-700`} /></Parallax>
          <span aria-hidden="true" className="absolute inset-0 grid place-items-center font-display text-8xl text-white/45 md:text-[9rem]">{p.mark}</span>
        </div>
        <div className="mono flex justify-between border-t border-white/10 px-5 py-3 text-[10px] text-cream/45"><span>{p.category}</span><span>Project {String(i + 1).padStart(2, '0')}</span></div>
      </div>
      <div className="md:col-span-5">
        <p className="mono text-accent">{String(i + 1).padStart(2, '0')} / {p.category}</p>
        <h3 className="mt-5 font-display text-4xl leading-[1.05] md:text-5xl">{p.title}</h3>
        <p className="mt-5 leading-relaxed text-cream/70">{p.description}</p>
        {p.tags.length > 0 && <ul className="mt-5 flex flex-wrap gap-2">{p.tags.map(t => <li key={t} className={tag}>{t}</li>)}</ul>}
        {(p.github || p.live) && <p className="mt-7 flex flex-wrap gap-3 text-sm">{p.live && <a className="pill pill-solid" href={p.live} target="_blank" rel="noopener noreferrer">Live demo <Arrow /></a>}{p.github && <a className="pill" href={p.github} target="_blank" rel="noopener noreferrer">GitHub <Arrow /></a>}</p>}
      </div>
    </article>
  )
}

function Card({ p, i }: { p: Project; i: number }) {
  return (
    <article className="group">
      <div className="relative overflow-hidden rounded-lg border border-white/10 bg-[#0c0c0c]">
        <div className="relative aspect-[16/10] overflow-hidden">
          <img src={p.art} alt="" aria-hidden="true" loading="lazy" className={`${p.mark ? 'art object-cover' : 'object-contain'} h-full w-full transition-transform duration-700 group-hover:scale-105`} />
          <span aria-hidden="true" className="absolute inset-0 grid place-items-center font-display text-7xl text-white/45 md:text-8xl">{p.mark}</span>
        </div>
        <div className="mono flex justify-between border-t border-white/10 px-5 py-3 text-[10px] text-cream/45"><span>{p.category}</span><span aria-hidden="true" className="arr">↗</span></div>
      </div>
      <p className="mono mt-6 text-accent">{String(i + 1).padStart(2, '0')} / {p.category}</p>
      <h3 className="mt-3 font-display text-3xl leading-tight md:text-4xl">{p.title}</h3>
      <p className="mt-4 leading-relaxed text-cream/70">{p.description}</p>
      {p.tags.length > 0 && <ul className="mt-4 flex flex-wrap gap-2">{p.tags.map(t => <li key={t} className={tag}>{t}</li>)}</ul>}
      {p.status && <p className="mono mt-5 text-[11px] text-accent">{p.status}</p>}
      {(p.github || p.live) && <p className="mt-5 flex flex-wrap gap-3 text-sm">{p.live && <a className="pill pill-solid" href={p.live} target="_blank" rel="noopener noreferrer">Live demo <Arrow /></a>}{p.github && <a className="pill" href={p.github} target="_blank" rel="noopener noreferrer">GitHub <Arrow /></a>}</p>}
    </article>
  )
}

export default function App() {
  const [palette, setPalette] = useState(false)
  const [gallery, setGallery] = useState<number | null>(null)
  const [certView, setCertView] = useState<number | null>(null)
  const [mode, setMode] = useState(0)
  const [active, setActive] = useState('')
  const [motion, setMotion] = useState(() => {
    try { const s = localStorage.getItem('motion'); if (s) return s === 'on' } catch { /* storage unavailable */ }
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  useEffect(() => { document.documentElement.classList.add('dark') }, [])
  useEffect(() => {
    document.documentElement.dataset.motion = motion ? 'on' : 'off'
    try { localStorage.setItem('motion', motion ? 'on' : 'off') } catch { /* storage unavailable */ }
  }, [motion])
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setActive(e.target.id) }), { rootMargin: '-45% 0px -50% 0px' })
    nav.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette(p => !p) } }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [])
  const close = useCallback(() => setPalette(false), [])
  const goTo = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  const items = [
    ...nav.map(([id, label]) => ({ label: `Go to ${label}`, hint: 'Section', run: goTo(id) })),
    { label: 'Download resume', hint: 'PDF', run: () => { const a = document.createElement('a'); a.href = profile.resume; a.download = ''; a.click() } },
    { label: motion ? 'Turn motion off' : 'Turn motion on', hint: 'Animations', run: () => setMotion(m => !m) },
    { label: 'Email me', hint: profile.email, run: () => { window.location.href = `mailto:${profile.email}` } },
    { label: 'Open GitHub', hint: 'External', run: () => window.open(profile.github, '_blank', 'noopener') },
    { label: 'Open LinkedIn', hint: 'External', run: () => window.open(profile.linkedin, '_blank', 'noopener') },
  ]
  const m = modes[mode]
  const [pA, ...pRest] = projects
  return (
    <>
      <div aria-hidden="true" className="bg-fx"><OrbitGlobe /></div>
      <Cursor />
      <Palette open={palette} onClose={close} items={items} />
      {gallery !== null && <Gallery title={naip[gallery].university} photos={naip[gallery].certificate ? [naip[gallery].certificate!, ...naip[gallery].photos] : naip[gallery].photos} soon={naip[gallery].photos.length === 0} onClose={() => setGallery(null)} />}
      {certView !== null && <Gallery title="Certificates" photos={certImages} start={certView} onClose={() => setCertView(null)} />}
      <a href="#about" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-cream focus:px-4 focus:py-2 focus:text-black">Skip to content</a>
      <Header openPalette={() => setPalette(true)} active={active} />
      <button type="button" onClick={() => setMotion(!motion)} aria-pressed={motion} aria-label={`Motion is ${motion ? 'on' : 'off'}. Press to turn it ${motion ? 'off' : 'on'}`} className="mono fixed bottom-3 right-3 z-30 rounded-lg border border-white/15 bg-black/70 px-3 py-2 text-[9px] md:bottom-5 md:right-5 md:px-3.5 md:py-2.5 md:text-[10px] backdrop-blur transition-colors hover:border-accent hover:text-accent">▣ Motion {motion ? 'on' : 'off'}</button>

      <main id="top">
        {/* HERO */}
        <section className="relative mx-auto grid max-w-6xl md:min-h-[100svh] items-start gap-14 px-6 pb-16 pt-28 md:grid-cols-12 md:pb-20 md:pt-40">
          <div className="rise md:col-span-7">
            <p className="mono flex items-center gap-2.5 text-cream/60"><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />{profile.title}</p>
            <h1 aria-label={profile.name} className="mt-6 font-display text-[clamp(3.2rem,6.4vw,6rem)] leading-[0.95] tracking-[-0.02em]">
              {[profile.name.split(' ').slice(0, 2).join(' '), profile.name.split(' ').slice(2).join(' ')].map((l, i) => <span key={l} aria-hidden="true" className="block overflow-hidden pb-[0.08em]"><span className="reveal-line block" style={{ animationDelay: `${i * 0.12}s` }}>{l}</span></span>)}
            </h1>
            <p className="mt-8 max-w-xl font-display text-2xl italic text-accent md:text-3xl"><SplitWords text={profile.headline} delay={500} /></p>
            <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed text-cream/80">{intro.slice(0, 1).map(t => <p key={t}>{t}</p>)}</div>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#projects" data-magnetic className="pill pill-solid"><SlideText>View My Work</SlideText><Arrow /></a>
              <a href={profile.resume} download data-magnetic className="pill"><SlideText>Download Resume</SlideText></a>
              <a href="#contact" data-magnetic className="pill"><SlideText>Contact Me</SlideText></a>
            </div>
            <div className="mt-7 flex flex-wrap gap-3 text-sm">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="pill"><LinkedInIcon />LinkedIn</a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="pill"><GitHubIcon />GitHub</a>
            </div>
          </div>
          <div className="rise rise-2 relative order-first mx-auto w-[74%] max-w-[300px] md:sticky md:top-28 md:order-none md:col-span-5 md:mx-0 md:w-full md:max-w-none">
            <div aria-hidden="true" className="absolute -right-4 -top-4 h-full w-full rounded-sm border border-accent/60" />
            <Tilt><img src={profile.photo} alt="Portrait of Abhishek Prasad Hule" width={900} height={900} fetchPriority="high" className="relative aspect-[4/5] w-full rounded-sm object-cover object-top" /></Tilt>
            <svg viewBox="0 0 120 120" aria-hidden="true" className="absolute -bottom-8 -left-4 h-28 w-28 animate-[spin_26s_linear_infinite] md:-left-8 md:h-32 md:w-32">
              <defs><path id="ring" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
              <circle cx="60" cy="60" r="58" fill="#050505" />
              <text fontSize="8" className="fill-white"><textPath href="#ring" textLength="284" lengthAdjust="spacing">COMPUTER SCIENCE ENGINEER • MIT-WPU • PUNE • </textPath></text>
              <text x="60" y="70" textAnchor="middle" fontSize="26" className="fill-accent">✳</text>
            </svg>
          </div>
        </section>

        {/* STATS */}
        <dl className="border-y border-white/10 bg-white/[0.02]">
          <div className="mx-auto grid max-w-[1400px] grid-cols-2 md:grid-cols-4 md:divide-x md:divide-white/10">
            {stats.map(([v, l]) => <div key={l} className="px-6 py-10 md:px-10"><dd className="font-display text-6xl leading-none md:text-7xl"><CountUp to={v} /></dd><dt className="mt-4 max-w-[16rem] text-sm leading-snug text-cream/60">{l}</dt></div>)}
          </div>
        </dl>

        {/* ABOUT */}
        <Section id="about" n="01" label="About me" aside="Pune, India">
          <div className="grid gap-14 md:grid-cols-2 md:gap-20">
            <div className="md:sticky md:top-28 md:self-start">
              <div className="mx-auto aspect-square w-full max-w-[460px]"><PointCloud mode={mode} /></div>
              <p className="mono mt-2 text-center text-[10px] text-cream/40">{m.label}</p>
              <div role="tablist" aria-label="Ways of working" className="mt-8 grid grid-cols-3 gap-2">
                {modes.map((x, i) => <button key={x.tab} role="tab" aria-selected={mode === i} type="button" onClick={() => setMode(i)} onMouseEnter={() => setMode(i)} className={`flex items-center justify-between rounded-md border px-4 py-3 text-left text-sm transition-colors ${mode === i ? 'border-[#e5d9c6] bg-[#e5d9c6] text-black' : 'border-white/15 text-cream/75 hover:border-white/40'}`}>{x.tab}<span aria-hidden="true" className="text-xs">↗</span></button>)}
              </div>
              <h3 className="mt-8 font-display text-3xl md:text-4xl">{m.title}</h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-cream/60">{m.text}</p>
              <a href={m.link[1]} className="ulink mt-5 text-sm">{m.link[0]} <Arrow /></a>
            </div>
            <div>
              <h2 className="font-display text-5xl leading-[1.02] md:text-6xl">Code is the starting point. <span className="italic">Solving problems is the point.</span></h2>
              <div className="mt-8 space-y-5 text-lg leading-[1.75] text-cream/75">{about.map(t => <p key={t}>{t}</p>)}</div>
              <dl className="mt-12 border-t border-white/10">{facts.map(([k, v]) => <div key={k} className="flex flex-col gap-1 border-b border-white/10 py-5 sm:flex-row sm:justify-between sm:gap-6"><dt className="mono text-[10px] text-cream/45">{k}</dt><dd className="sm:text-right">{v}</dd></div>)}</dl>
              <p className="mono mb-4 mt-12 text-[10px] text-accent">What I bring</p>
              <ul className="flex flex-wrap gap-2">{strengths.map(s => <li key={s} className="rounded-full border border-white/15 px-4 py-1.5 text-sm transition-colors hover:border-accent hover:text-accent">{s}</li>)}</ul>
            </div>
          </div>
        </Section>

        {/* PROJECTS */}
        <Section id="projects" n="02" label="Projects" aside="Built. Tested. Shipped.">
          <div className="mb-20 grid gap-8 md:grid-cols-12 md:items-end">
            <BlurReveal className="md:col-span-8"><h2 className="font-display text-6xl leading-[0.98] md:text-8xl">Ideas are a start. <span className="italic">This is the work.</span></h2></BlurReveal>
            <p className="max-w-xs text-sm leading-relaxed text-cream/60 md:col-span-4 md:justify-self-end">From a MERN dashboard to a multithreaded fraud engine. A few things I have built.</p>
          </div>
          <div className="space-y-24 md:space-y-32">
            <Feature p={pA} i={0} />
            <div className="grid gap-x-12 gap-y-20 md:grid-cols-2">{pRest.map((p, i) => <Card key={p.title} p={p} i={i + 1} />)}</div>
          </div>
          <p className="mt-20 flex flex-wrap gap-x-8 gap-y-3 text-sm"><a className="ulink" href={profile.github} target="_blank" rel="noopener noreferrer">All code on GitHub <Arrow /></a></p>
        </Section>

        {/* EXPERIENCE */}
        <Section id="experience" n="03" label="Internships & experience" aside="Real teams. Real code.">
          <ol>
            {experience.map((x, i) => <li key={x.company} className="grid gap-8 border-b border-white/10 py-12 first:border-t md:grid-cols-12 md:gap-12">
              <div className="md:col-span-5">
                <p className="mono text-accent">{String(i + 1).padStart(2, '0')} / {x.period}</p>
                {i === 0 && <span className="mono mt-4 inline-block rounded bg-accent px-2.5 py-1 text-[10px] text-black">Latest internship</span>}
                <h3 className="mt-5 font-display text-4xl leading-[1.05] md:text-6xl">{x.company}</h3>
                <p className="mt-3 text-cream/65">{x.role}{x.note && ` · ${x.note}`}</p>
                <div className="group relative mt-8 w-full max-w-[320px] overflow-hidden rounded-lg border border-white/10 bg-[#0c0c0c]">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img src={x.art} alt="" aria-hidden="true" loading="lazy" className={`${x.mark ? 'art ' : ''}h-full w-full object-cover transition-transform duration-700 group-hover:scale-105`} />
                    <span aria-hidden="true" className="absolute inset-0 grid place-items-center font-display text-5xl text-white/45">{x.mark}</span>
                  </div>
                  <div className="mono flex justify-between border-t border-white/10 px-4 py-2.5 text-[9px] text-cream/45"><span>Internship {String(i + 1).padStart(2, '0')}</span><span>{x.period.split(' – ')[0]}</span></div>
                </div>
              </div>
              <div className="md:col-span-7">
                <ul className="space-y-4">{x.points.map(p => <li key={p} className="flex gap-4 leading-relaxed text-cream/80"><span aria-hidden="true" className="mt-2.5 h-px w-4 shrink-0 bg-accent" />{p}</li>)}</ul>
                <ul className="mt-7 flex flex-wrap gap-2">{x.tags.map(t => <li key={t} className={tag}>{t}</li>)}</ul>
              </div>
            </li>)}
          </ol>
        </Section>

        {/* SKILLS */}
        <Section id="skills" n="04" label="Technical skills" aside="Languages, frameworks and tools">
          <div className="grid gap-16 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="font-display text-6xl leading-[0.98] md:text-7xl">What I <span className="italic">work with.</span></h2>
              <p className="mt-6 text-sm text-cream/55">Everything I use to take an idea from the database to the interface.</p>
              <ol className="mt-12 space-y-5 border-t border-white/10 pt-8">{steps.map((s, i) => <li key={s} className="flex items-center gap-4 font-display text-2xl"><span className="mono grid h-7 w-7 place-items-center rounded-full border border-accent/60 text-[9px] text-accent">{String(i + 1).padStart(2, '0')}</span>{s}</li>)}</ol>
            </div>
            <div className="md:col-span-8"><SkillList items={skills} /></div>
          </div>
        </Section>

        {/* EDUCATION */}
        <Section id="education" n="05" label="Education" aside="Where it started">
          <ol>
            {education.map(e => <li key={e.degree} className="grid gap-4 border-b border-white/10 py-10 first:border-t md:grid-cols-12 md:gap-10 md:py-12">
              <div className="md:col-span-3">
                <p className="mono text-accent">{e.period}</p>
                <p className="mono mt-3 inline-block rounded border border-accent/50 px-2.5 py-1 text-[10px] text-accent">{e.school.includes('University') ? 'University' : 'School'}</p>
              </div>
              <div className="md:col-span-9">
                <h3 className="font-display text-4xl leading-[1.05] text-cream md:text-6xl">{e.school}</h3>
                <p className="mt-4 text-xl text-cream/80 md:text-2xl">{e.degree}</p>
                <p className="mono mt-3 text-[10px] text-cream/45">{e.detail}</p>
              </div>
            </li>)}
          </ol>
        </Section>

        {/* NAIP */}
        <Section id="naip" n="06" label="National Academic Immersion Program" aside="Two universities. Two programmes.">
          <BlurReveal><h2 className="max-w-4xl font-display text-6xl leading-[0.98] md:text-8xl">National Academic Immersion <span className="italic">Program</span></h2></BlurReveal>
          <ol className="mt-16 grid gap-6 md:grid-cols-2">
            {naip.map((n, i) => <li key={n.university}>
              <Spot className="h-full cursor-pointer !p-8 md:!p-10" onClick={() => setGallery(i)}>
                <p className="mono text-accent">NAIP {String(i + 1).padStart(2, '0')} · {n.date}</p>
                <h3 className="mt-6 font-display text-4xl leading-[1.05] md:text-5xl">{n.university}</h3>
                <p className="mt-6 text-lg">{n.title}</p>
                <p className="mt-3 leading-relaxed text-cream/65">{n.summary}</p>
                <ul className="mt-6 flex flex-wrap gap-2">{n.topics.map(t => <li key={t} className={tag}>{t}</li>)}</ul>
                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <button type="button" onClick={e => { e.stopPropagation(); setGallery(i) }} className="pill pill-solid"><SlideText>See photos</SlideText><Arrow /></button>
                  <span className="mono text-[10px] text-cream/45">{n.photos.length > 0 ? `${n.photos.length} photos + certificate` : n.certificate ? 'Certificate · photos soon' : 'Photos soon'}</span>
                </div>
              </Spot>
            </li>)}
          </ol>
        </Section>

        {/* CERTIFICATES */}
        <Section id="certifications" n="07" label="Certifications & achievements" aside={`${certificates.length} in total`}>
          <div className="space-y-20">
            {certGroups.map(([group, list]) => <div key={group}>
              <h3 className="font-display text-3xl md:text-5xl">{group}</h3>
              <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {list.map(c => <li key={c.title} className="flex">
                  <article className="group flex w-full flex-col overflow-hidden rounded-lg border border-white/10 bg-[#0c0c0c] transition-colors duration-300 hover:border-accent">
                    <button type="button" onClick={() => setCertView(certImages.findIndex(x => x.src === c.image))} aria-label={`View ${c.title} certificate`} className="block w-full overflow-hidden bg-white/[0.03]">
                      <img src={c.image} alt={certAlt(c)} loading="lazy" className="aspect-[4/3] w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]" />
                    </button>
                    <div className="flex flex-1 flex-col border-t border-white/10 p-5">
                      <h4 className="text-lg leading-snug">{c.title}</h4>
                      {c.issuer && <p className="mt-1 text-sm text-cream/60">{c.issuer}</p>}
                      {c.date && <p className="mono mt-3 text-[10px] text-accent">{c.date}</p>}
                      {c.detail && <p className="mt-2 text-sm leading-relaxed text-cream/55">{c.detail}</p>}
                    </div>
                  </article>
                </li>)}
              </ul>
            </div>)}
          </div>
        </Section>

        {/* HOBBIES */}
        <Section id="interests" n="08" label="Hobbies & interests" aside="Outside the code">
          <ul className="flex flex-wrap gap-3 text-xl md:text-2xl">{hobbies.map(h => <li key={h} className="rounded-full border border-white/15 px-6 py-3 transition-colors hover:border-accent hover:text-accent">{h}</li>)}</ul>
        </Section>

        {/* RESUME */}
        <Section id="resume" n="09" label="Resume" aside="One page, PDF">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <h2 className="max-w-2xl font-display text-5xl leading-[1.02] md:text-7xl">The short version, <span className="italic">on one page.</span></h2>
            <a href={profile.resume} download data-magnetic className="pill pill-solid"><SlideText>Download resume (PDF)</SlideText><span aria-hidden="true">↓</span></a>
          </div>
        </Section>

        {/* CONTACT */}
        <Section id="contact" n="10" label="Get in touch" aside="Open to internships and entry-level roles">
          <BlurReveal><h2 className="max-w-5xl font-display text-6xl leading-[0.98] md:text-[8rem]">Have an idea or an opportunity? <span className="italic">Let’s connect.</span></h2></BlurReveal>
          <div className="mt-20 grid gap-14 md:grid-cols-12">
            <div className="md:col-span-5">
              <ul className="border-t border-white/10">
                {([['Email', profile.email, `mailto:${profile.email}`], ['LinkedIn', 'abhishek-hule', profile.linkedin], ['GitHub', 'abhishekkk-17', profile.github]] as const).map(([k, v, h]) => <li key={k} className="border-b border-white/10">
                  <a href={h} {...(h.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} data-magnetic className="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-accent">
                    <span><span className="mono block text-[10px] text-cream/45">{k}</span><span className="mt-1 block break-all text-lg">{v}</span></span>
                    <span aria-hidden="true" className="arr text-xl">↗</span>
                  </a>
                </li>)}
                <li className="border-b border-white/10 py-5"><span className="mono block text-[10px] text-cream/45">Based in</span><span className="mt-1 block text-lg">Pune, India · <PuneTime /> IST</span></li>
              </ul>
              <div className="mt-8 flex flex-wrap gap-3 text-sm">
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="pill"><LinkedInIcon />LinkedIn</a>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="pill"><GitHubIcon />GitHub</a>
              </div>
            </div>
            <div className="md:col-span-7"><Spot className="!p-8 md:!p-10"><h3 className="mb-8 font-display text-3xl">Send me a message</h3><Contact /></Spot></div>
          </div>
        </Section>
      </main>
      <footer className="border-t border-white/10 py-8">
        <div className="mono mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-6 text-[10px] text-cream/45 md:px-10">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <p>Pune, India · <PuneTime /> IST</p>
          <a href="#top" className="hover:text-accent">Back to top ↑</a>
        </div>
      </footer>
    </>
  )
}
