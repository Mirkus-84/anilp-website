import { CalendarDays } from 'lucide-react'
import { Link } from 'react-router-dom'
import { webinars2027, webinarCalendarUrl, webinarCalendarNotice, webinarCalendarTitle } from '../data/site'
import { CTAButton } from './CTAButton'
import { fiscalWebinar } from '../data/fiscalWebinar'

export function WebinarPreview() {
  return (
    <section className="border-y border-[#D9E1E8] bg-[#F7F9FB] py-12 sm:py-16" aria-label={webinarCalendarTitle}>
      <div className="container-page">
        <p className="text-sm font-bold uppercase tracking-wide text-[#066B67]">Formazione ANILP</p>
        <h2 className="mt-3 text-3xl font-black text-[#1E2A44]">{webinarCalendarTitle}</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {webinars2027.map((event) => (
            <Link key={event.month} to={event.title === fiscalWebinar.title ? fiscalWebinar.route : webinarCalendarUrl} className="block rounded-md border border-[#D9E1E8] bg-white p-5 transition hover:border-[#087F7A] hover:shadow-md focus-visible:outline-[#087F7A]">
              <p className="flex items-center gap-2 text-sm font-bold text-[#066B67]"><CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />{event.dateLabel ?? event.month}</p>
              <h3 className="mt-3 font-black text-[#1E2A44]">{event.title}</h3>
              {event.subtitle && <p className="mt-2 text-sm leading-6 text-[#475569]">{event.subtitle}</p>}
              <p className="mt-3 text-sm font-semibold text-[#066B67]">{event.speaker}</p>
            </Link>
          ))}
        </div>
        <p className="mt-5 text-sm text-[#475569]">{webinarCalendarNotice}</p>
        <div className="mt-5"><CTAButton to={webinarCalendarUrl}>Consulta il programma completo</CTAButton></div>
      </div>
    </section>
  )
}
