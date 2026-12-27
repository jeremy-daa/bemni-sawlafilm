'use client'

import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'

type State = 'idle' | 'submitting' | 'error'

const inputBase =
  'w-full bg-white border border-black/12 rounded-[3px] px-3.5 py-2.5 text-[13px] font-light text-ink placeholder:text-silver/70 focus:outline-none focus:border-ember focus:ring-1 focus:ring-ember/20 transition-all duration-200'

const labelBase =
  'block text-[11px] font-medium text-ink/60 tracking-[0.04em] uppercase mb-1.5'

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className={labelBase}>
        {label}
        {required && <span className="text-ember-ink ml-0.5" aria-hidden="true">*</span>}
      </span>
      {children}
    </label>
  )
}

export function ContactForm() {
  const router = useRouter()
  const [state, setState] = useState<State>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState('submitting')
    setErrorMsg('')

    const formData = new FormData(e.currentTarget)
    const data = Object.fromEntries(formData.entries())

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!res.ok) {
        // Show the server's own message for problems the visitor can fix
        // (invalid email, missing details, too many attempts).
        let msg = ''
        if (res.status === 400 || res.status === 429) {
          try { msg = (await res.json())?.message ?? '' } catch {}
          if (msg === 'Spam detected') msg = ''
        }
        setErrorMsg(msg || "We couldn't send your message just now. Please try again, or email production@ethiopiafilmfixer.com or message us on WhatsApp.")
        setState('error')
        return
      }
      router.push('/thank-you')
    } catch (err) {
      console.error(err)
      setErrorMsg("We couldn't send your message just now. Please try again, or email production@ethiopiafilmfixer.com or message us on WhatsApp.")
      setState('error')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Name and role" required>
          <input
            type="text"
            name="name"
            placeholder="e.g. Jane Smith, Series Producer"
            required
            className={inputBase}
          />
        </Field>
        <Field label="Company or broadcaster">
          <input
            type="text"
            name="company"
            placeholder="e.g. BBC Studios, Wildfire TV"
            className={inputBase}
          />
        </Field>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Email" required>
          <input
            type="email"
            name="email"
            placeholder="you@production.com"
            required
            className={inputBase}
          />
        </Field>
        <Field label="WhatsApp / phone">
          <input
            type="tel"
            name="phone"
            placeholder="+44 7700 900 000"
            className={inputBase}
          />
        </Field>
      </div>

      <Field label="What are you planning?">
        <select name="enquiry_type" className={inputBase + ' appearance-none cursor-pointer'}>
          <option value="">Select enquiry type…</option>
          <option>Production quote / fixer request</option>
          <option>Permit feasibility question</option>
          <option>Drone / aerial planning</option>
          <option>Equipment customs question</option>
          <option>Location scouting enquiry</option>
          <option>General filming in Ethiopia question</option>
          <option>Other</option>
        </select>
      </Field>

      <Field label="Message" required>
        <textarea
          name="message"
          rows={5}
          placeholder="Share your project, dates, locations, crew size, subject matter, or any specific question. As much or as little as you have right now."
          required
          className={inputBase + ' resize-y min-h-[110px]'}
        />
      </Field>

      {/* Honeypot */}
      <div className="absolute left-[-9999px] top-0" aria-hidden="true">
        <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
      </div>

      <p className="text-[10px] font-light text-stone italic leading-[1.6]">
        All enquiries are handled confidentially. We sign an NDA on request.
      </p>

      <button
        type="submit"
        disabled={state === 'submitting'}
        className="w-full bg-ember text-ink text-[12px] font-medium tracking-[0.08em] uppercase px-6 py-3.5 rounded-[2px] hover:bg-ember-glow transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed hover:-translate-y-px"
      >
        {state === 'submitting' ? 'Sending…' : 'Send message'}
      </button>

      <p role="alert" aria-live="assertive" className="text-[12px] text-ember-ink text-center min-h-[1em]">
        {state === 'error' ? errorMsg : ''}
      </p>
    </form>
  )
}
