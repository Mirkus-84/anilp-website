import { CalendarDays } from 'lucide-react'
import { Card } from '../components/Card'
import { PageHero } from '../components/PageHero'
import { CTAButton } from '../components/CTAButton'
import { Seo } from '../components/Seo'
import { webinars2027, webinarCalendarNotice, webinarCalendarTitle } from '../data/site'
import { fiscalWebinar, fiscalRegistrationOpen } from '../data/fiscalWebinar'
import { useEffect, useState } from 'react'
import { FiscalWebinarFeature } from '../components/FiscalWebinarFeature'

export function Events() {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => { const timer = window.setInterval(() => setNow(Date.now()), 30000); return () => window.clearInterval(timer) }, [])
  const open = fiscalRegistrationOpen(now)
  const items = ['Congressi', 'Corsi', 'Tavoli tecnici', 'Incontri territoriali', 'Attività ECM future']

  return (
    <>
      <Seo
        title="Eventi e formazione | ANILP"
        description="La programmazione di eventi, webinar, congressi, corsi e tavoli tecnici dell’associazione ANILP."
      />
      <PageHero
        badge="Formazione permanente"
        title="Eventi e formazione"
        text="ANILP partecipa agli appuntamenti dedicati alla libera professione infermieristica e sviluppa iniziative di confronto e formazione."
      />
      <section className="bg-white py-12 sm:py-16">
        <div className="container-page">
          <FiscalWebinarFeature />
          <h2 className="mb-5 mt-10 text-2xl font-black text-[#1E2A44]">Eventi precedenti</h2>
          <Card className="mb-6 border-l-4 border-l-[#087F7A]">
            <p className="text-sm font-bold uppercase tracking-wide text-[#066B67]">3 dicembre 2026 · Online · Gratuito</p>
            <h2 className="mt-3 text-2xl font-black text-[#1E2A44]">ANILP – Il futuro della libera professione infermieristica</h2>
            <p className="mt-3 leading-7 text-[#334155]">Dalle 21:00 alle 22:00. Presentazione degli organi associativi, della missione e delle prospettive di ANILP. Aperto a tutti, anche ai non soci.</p>
            <div className="mt-6"><CTAButton to="/webinar">Scopri il webinar</CTAButton></div>
          </Card>
          <Card className="border-l-4 border-l-[#087F7A]">
            <p className="text-sm font-bold uppercase tracking-wide text-[#066B67]">29 ottobre 2026 · Mestre (VE)</p>
            <h2 className="mt-3 text-2xl font-black text-[#1E2A44]">Libera Professione Infermieristica Senza Confini</h2>
            <p className="mt-3 leading-7 text-[#334155]">
              Auditorium M9, via Giovanni Pascoli 11, dalle 8:30 alle 14:00.
              Evento gratuito promosso da OPI Venezia con patrocinio FNOPI, accreditato
              per 2,10 crediti ECM. In occasione dell’evento sarà presentata ufficialmente ANILP.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <CTAButton to="/news/presentazione-ufficiale-anilp-venezia-2026">Scopri il programma</CTAButton>
              <CTAButton to="https://www.opivenezia.it/notizie/tutte-le-notizie/656-opi-venezia-formazione-al-via-levento-libera-professione-infermieristica-senza-confini" variant="secondary" external>Notizia OPI Venezia</CTAButton>
            </div>
          </Card>
        </div>
      </section>
      <section className="bg-slate-50 py-12 sm:py-16" aria-labelledby="webinar-2027">
        <div className="container-page">
          <p className="text-sm font-bold uppercase tracking-wide text-[#066B67]">Formazione ANILP</p>
          <h2 id="webinar-2027" className="scroll-mt-24 mt-3 text-3xl font-black text-[#1E2A44]">{webinarCalendarTitle}</h2>
          <p className="mt-3 max-w-3xl leading-7 text-[#475569]">Sei appuntamenti dedicati alla fiscalità e allo sviluppo delle competenze cliniche, organizzative e imprenditoriali dell’infermiere libero professionista, da dicembre 2026 a maggio 2027.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {webinars2027.map((webinar) => (
              <Card key={webinar.month} className="border-l-4 border-l-[#087F7A]">
                <div className="flex items-center gap-2 text-[#066B67]">
                  <CalendarDays className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <p className="text-sm font-bold uppercase tracking-wide">{webinar.dateLabel ?? webinar.month}</p>
                </div>
                <h3 className="mt-4 text-xl font-black text-[#1E2A44]">{webinar.title}</h3>
                {webinar.subtitle && <p className="mt-2 leading-7 text-[#334155]">{webinar.subtitle}</p>}
                <p className="mt-5 font-bold text-[#066B67]">Con {webinar.speaker}</p>
                {webinar.bio && <p className="mt-2 leading-7 text-[#475569]">{webinar.bio}</p>}
                {webinar.title === fiscalWebinar.title && <div className="mt-5"><CTAButton to={open ? fiscalWebinar.registrationUrl : fiscalWebinar.route} external={open} sameTab>{open ? "Iscriviti gratuitamente" : "Dettagli webinar"}</CTAButton></div>}
              </Card>
            ))}
          </div>
          <p className="mt-6 text-sm leading-6 text-[#475569]">{webinarCalendarNotice}</p>
        </div>
      </section>
      <section className="bg-white py-20">
        <div className="container-page grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <Card key={item}>
              <CalendarDays className="h-8 w-8 text-[#087F7A]" aria-hidden="true" />
              <h2 className="mt-5 text-xl font-black text-[#1E2A44]">{item}</h2>
              <p className="mt-3 leading-7 text-[#475569]">
                Programmazione in fase di definizione. Date, programmi e
                modalità di partecipazione saranno pubblicati dopo l’approvazione
                delle iniziative da parte degli organi competenti.
              </p>
            </Card>
          ))}
        </div>
      </section>
    </>
  )
}
