import { useRef, useState } from 'react'
import { whatsappUrl } from '../../data/site'
import { track } from '../../utils/analytics'

type Values = Record<'name' | 'phone' | 'type' | 'budget' | 'location' | 'message', string>
const empty: Values = { name: '', phone: '', type: '', budget: '', location: '', message: '' }
const types = ['Residence', 'Villa', 'Apartment', 'Penthouse', 'Commercial space', 'Modular kitchen', 'Bespoke furniture', 'Consultation', 'Not sure yet']
const budgets = ['Under ₹25 lakh', '₹25 to 50 lakh', '₹50 lakh to 1 crore', '₹1 to 3 crore', 'Above ₹3 crore', 'Prefer to discuss']

const rules: Partial<Record<keyof Values, (v: string) => string>> = {
  name: (v) => (v.trim().length < 2 ? 'Please enter your full name' : ''),
  phone: (v) => (/^\+?[\d\s()-]+$/.test(v.trim()) && v.replace(/\D/g, '').length >= 8 && v.replace(/\D/g, '').length <= 15 ? '' : 'Please enter a phone number with 8 to 15 digits'),
  type: (v) => (v ? '' : 'Please choose a project type'),
  budget: (v) => (v ? '' : 'Please choose a range; an estimate is fine'),
  location: (v) => (v.trim() ? '' : 'Please tell us the city or area'),
  message: (v) => (v.trim().length < 10 ? 'Please add a sentence about the space' : ''),
}
const labels: Record<keyof Values, string> = { name: 'Full name', phone: 'Phone', type: 'Project type', budget: 'Approximate budget', location: 'Location', message: 'Message' }
const order = Object.keys(empty) as (keyof Values)[]

export function ContactForm() {
  const [v, setV] = useState(empty)
  const [err, setErr] = useState<Partial<Values>>({})
  const [state, setState] = useState<'edit' | 'opened' | 'blocked'>('edit')
  const [copied, setCopied] = useState(false)
  const form = useRef<HTMLFormElement>(null)
  const result = useRef<HTMLDivElement>(null)
  const text = order.map((k) => `${labels[k]}: ${v[k]}`).join('\n')
  const message = `Hello AAKANKSHA, I would like to talk about a space.\n\n${text}`
  const finish = (s: typeof state) => { setState(s); requestAnimationFrame(() => result.current?.focus()) }

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const found: Partial<Values> = {}
    for (const k of order) { const m = rules[k]?.(v[k]); if (m) found[k] = m }
    setErr(found)
    const first = order.find((k) => found[k])
    if (first) { (form.current?.elements.namedItem(first) as HTMLElement | null)?.focus(); return }
    // Opened inside the click so browsers allow it. Nothing is stored or sent by this website.
    const tab = window.open(whatsappUrl(message), '_blank')
    if (tab) tab.opener = null
    track('contact_submitted', { project_type: v.type })
    finish(tab ? 'opened' : 'blocked')
  }
  const field = (k: keyof Values) => ({
    id: `f-${k}`, name: k, value: v[k], required: true, className: 'field', 'aria-invalid': Boolean(err[k]), 'aria-describedby': err[k] ? `e-${k}` : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => { setV({ ...v, [k]: e.target.value }); if (err[k]) setErr({ ...err, [k]: rules[k]?.(e.target.value) || undefined }) },
    onBlur: () => { if (v[k]) setErr((p) => ({ ...p, [k]: rules[k]?.(v[k]) || undefined })) },
  })
  const wrap = (k: keyof Values, control: React.ReactNode, wide = false) => (
    <div className={wide ? 'sm:col-span-2' : ''}>
      <label htmlFor={`f-${k}`} className="small muted">{labels[k]}</label>
      {control}
      {err[k] && <p id={`e-${k}`} className="small mt-2 text-error">{err[k]}</p>}
    </div>
  )
  const options = (list: string[]) => <><option value="" disabled>Please choose</option>{list.map((o) => <option key={o}>{o}</option>)}</>

  if (state !== 'edit') {
    return (
      <div ref={result} tabIndex={-1} role="status" className="outline-none">
        <h3 className="h3">{state === 'opened' ? 'One last step in WhatsApp' : 'Your enquiry is ready'}</h3>
        <p className="muted mt-3 max-w-[52ch]">{state === 'opened' ? 'WhatsApp has opened with your enquiry written out. Press send there to deliver it.' : 'Your browser did not open WhatsApp by itself. Use the button below, then press send there.'}</p>
        <pre className="small mt-6 max-h-72 overflow-auto whitespace-pre-wrap break-words border-y rule py-5 font-sans">{text}</pre>
        <div className="mt-7 flex flex-wrap gap-3">
          <a className="btn btn-solid" href={whatsappUrl(message)} target="_blank" rel="noreferrer" onClick={() => track('whatsapp_clicked', { place: 'form' })}>Open WhatsApp</a>
          <button type="button" className="btn btn-line" onClick={async () => { try { await navigator.clipboard.writeText(text); setCopied(true) } catch { setCopied(false) } }}>{copied ? 'Copied' : 'Copy text'}</button>
        </div>
        <button type="button" className="link mt-4" onClick={() => setState('edit')}><span>Edit the enquiry</span></button>
      </div>
    )
  }
  return (
    <form ref={form} onSubmit={submit} noValidate aria-label="Project enquiry" className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
      {wrap('name', <input {...field('name')} autoComplete="name" />)}
      {wrap('phone', <input {...field('phone')} type="tel" autoComplete="tel" inputMode="tel" />)}
      {wrap('location', <input {...field('location')} autoComplete="address-level2" />, true)}
      {wrap('type', <select {...field('type')}>{options(types)}</select>)}
      {wrap('budget', <select {...field('budget')}>{options(budgets)}</select>)}
      {wrap('message', <textarea {...field('message')} rows={4} />, true)}
      <div className="sm:col-span-2"><button className="btn btn-solid w-full sm:w-auto">Send on WhatsApp</button></div>
    </form>
  )
}
