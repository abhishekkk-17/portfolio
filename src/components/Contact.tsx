import { useState, type FormEvent } from 'react'
import { profile } from '../content'
import { btnPrimary } from './ui'
type Status = 'idle' | 'sending' | 'sent' | 'error'
const field = 'mt-2 w-full rounded-md border border-ink/25 bg-transparent px-4 py-3 text-base focus:border-accent dark:border-white/25'
export default function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const d = new FormData(form)
    if (d.get('botcheck')) return
    const key = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined
    if (!key) { // fallback until the form key is configured
      const body = encodeURIComponent(`${d.get('message')}\n\nFrom: ${d.get('name')} (${d.get('email')})`)
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Portfolio enquiry')}&body=${body}`
      return
    }
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: key, subject: 'New message from your portfolio', name: d.get('name'), email: d.get('email'), message: d.get('message') }),
      })
      const json = await res.json()
      if (!json.success) throw new Error('failed')
      form.reset(); setStatus('sent')
    } catch { setStatus('error') }
  }
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <label className="block text-sm font-medium">Name<input name="name" required autoComplete="name" className={field} /></label>
      <label className="block text-sm font-medium">Email<input name="email" type="email" required autoComplete="email" className={field} /></label>
      <label className="block text-sm font-medium">Message<textarea name="message" required rows={5} className={field} /></label>
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" />
      <button type="submit" disabled={status === 'sending'} className={`${btnPrimary} disabled:opacity-60`}>{status === 'sending' ? 'Sending…' : 'Send message'}</button>
      <p role="status" aria-live="polite" className="text-sm">
        {status === 'sent' && 'Message sent. I will reply by email.'}
        {status === 'error' && `The message did not send. Please email ${profile.email} directly.`}
      </p>
    </form>
  )
}
