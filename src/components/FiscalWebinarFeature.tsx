import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CTAButton } from './CTAButton'
import { fiscalWebinar, fiscalRegistrationOpen } from '../data/fiscalWebinar'

export function FiscalWebinarFeature({ compact = false }: { compact?: boolean }) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 30000)
    return () => window.clearInterval(timer)
  }, [])
  const open = fiscalRegistrationOpen(now)
  const past = now >= Date.parse(fiscalWebinar.endsAt)
  const closed = now >= Date.parse(fiscalWebinar.registrationClosesAt)
  return (
    <article className="grid items-center gap-5 rounded-xl border border-[#D9E1E8] bg-white p-4 text-[#1E2A44] shadow-sm sm:p-5 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]" aria-label="Webinar ANILP sulla fatturazione elettronica">
      <Link to={fiscalWebinar.route} className={compact ? 'block w-full max-w-[420px] overflow-hidden rounded-lg focus-visible:outline-[#087F7A]' : 'block overflow-hidden rounded-lg focus-visible:outline-[#087F7A]'}>
        <img src={fiscalWebinar.imageUrl} alt={fiscalWebinar.imageAlt} width={1600} height={900} className="h-auto w-full object-contain" loading={compact ? 'eager' : 'lazy'} />
      </Link>
      <div>
        <p className="text-sm font-bold uppercase tracking-wide text-[#066B67]">{past ? 'Webinar concluso' : open ? 'Prossimo webinar · Iscrizioni aperte' : closed ? 'Iscrizioni concluse' : 'Webinar ANILP'}</p>
        <h2 className="mt-2 text-xl font-black sm:text-2xl">{fiscalWebinar.title}</h2>
        <p className="mt-2 text-sm font-semibold">23 dicembre 2026 · 21:00–22:00 · Google Meet</p>
        <p className="mt-2 text-sm leading-6 text-[#475569]">Con {fiscalWebinar.speaker}. Regime forfettario e ordinario. Partecipazione gratuita, aperta a tutti.</p>
        {open && <p className="mt-2 text-sm font-semibold text-[#066B67]">Iscrizioni entro il {fiscalWebinar.registrationDeadlineLabel}.</p>}
        <div className="mt-4 flex flex-wrap gap-3">
          {open && <CTAButton to={fiscalWebinar.registrationUrl} external sameTab>Iscriviti gratuitamente</CTAButton>}
          <CTAButton to={fiscalWebinar.route} variant="secondary">{open ? 'Programma e informazioni' : 'Dettagli webinar'}</CTAButton>
        </div>
      </div>
    </article>
  )
}
