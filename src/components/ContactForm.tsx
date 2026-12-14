import { Send } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const inFlight = useRef(false)

  return (
    <form
      className="rounded-md border border-[#D9E1E8] bg-white p-6 shadow-sm shadow-slate-950/5"
      name="anilp-contact"
      method="POST"
      onSubmit={async (event) => {
        event.preventDefault()
        if (inFlight.current) return
        const form = event.currentTarget
        const fields = new FormData(form)
        const body = new URLSearchParams()
        fields.forEach((value, key) => {
          if (typeof value === 'string') body.append(key, value)
        })
        inFlight.current = true
        setStatus('sending')
        try {
          const response = await fetch('/contact-form.html', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: body.toString(),
          })
          const html = await response.text()
          if (!response.ok || html.includes('anilp-form-blueprint') || /id=["']root["']/.test(html)) {
            throw new Error('Contact submission not acknowledged')
          }
          form.reset()
          setStatus('success')
        } catch {
          setStatus('error')
        } finally {
          inFlight.current = false
        }
      }}
    >
      <input type="hidden" name="form-name" value="anilp-contact" />
      <div hidden aria-hidden="true">
        <label>Lascia vuoto questo campo<input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className="grid gap-5">
        <h2 className="text-2xl font-black text-[#1E2A44]">Scrivi all’associazione</h2>
        <p className="text-sm leading-6 text-[#475569]">Compila i campi per inviare la tua richiesta direttamente all’associazione.</p>
        <label className="grid gap-2 text-sm font-bold text-[#1F2937]">
          Nome e cognome
          <input
            className="rounded-md border border-[#D9E1E8] px-4 py-3 font-normal text-[#101828] transition focus:border-[#087F7A]"
            type="text"
            name="name"
            autoComplete="name"
            required
            maxLength={120}
          />
        </label>
        <label className="grid gap-2 text-sm font-bold text-[#1F2937]">
          Email
          <input
            className="rounded-md border border-[#D9E1E8] px-4 py-3 font-normal text-[#101828] transition focus:border-[#087F7A]"
            type="email"
            name="email"
            autoComplete="email"
            required
            maxLength={254}
          />
        </label>
        <label className="grid gap-2 text-sm font-bold text-[#1F2937]">
          Messaggio
          <textarea
            className="min-h-36 rounded-md border border-[#D9E1E8] px-4 py-3 font-normal text-[#101828] transition focus:border-[#087F7A]"
            name="message"
            required
            maxLength={3000}
          />
        </label>
        <p className="text-sm leading-6 text-[#475569]">
          I dati servono a gestire la tua richiesta, secondo l’<Link to="/privacy-policy" className="font-semibold text-[#066B67] underline underline-offset-4">informativa privacy</Link>.
          {' '}Non inserire dati sanitari o informazioni riservate di terzi.
        </p>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[linear-gradient(135deg,#087F7A,#066B67)] px-5 py-3 text-sm font-bold text-white shadow-md shadow-teal-900/10 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[linear-gradient(135deg,#066B67,#055754)] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === 'sending' ? 'Invio in corso…' : 'Invia richiesta'}
          <Send className="h-4 w-4" aria-hidden="true" />
        </button>
        <p className="text-sm leading-6 text-[#475569]" role="status">
          {status === 'success' ? 'Grazie! La richiesta è stata inviata. Ti risponderemo all’indirizzo indicato.' : status === 'error' ? 'Non è stato possibile confermare l’invio. I dati restano nel modulo; puoi anche contattarci direttamente via email.' : status === 'sending' ? 'Stiamo inviando la tua richiesta.' : 'Puoi anche scriverci direttamente.'}
          {' '}<a className="font-semibold text-[#066B67] underline" href="mailto:info@anilp.it">info@anilp.it</a>
        </p>
      </div>
    </form>
  )
}
