// Only enable after Yapla supplies the actual new event URLs and the date is confirmed.
export const fiscalWebinar = {
  route: '/webinar-fatturazione-2027',
  code: 'anilp_20261223',
  title: 'Nuove diciture in fattura dal 1° gennaio 2027',
  speaker: 'Giovanni Anelli',
  imageUrl: '/webinar/anilp-fatturazione-2026-12-23.png',
  imageAlt: 'Webinar gratuito ANILP: nuove diciture in fattura dal 1° gennaio 2027, con Giovanni Anelli, 23 dicembre 2026 dalle 21 alle 22.',
  date: 'Mercoledì 23 dicembre 2026',
  time: '21:00 – 22:00 (ora italiana)',
  startsAt: '2026-12-23T21:00:00+01:00',
  endsAt: '2026-12-23T22:00:00+01:00',
  registrationClosesAt: '2026-12-23T20:00:00+01:00',
  registrationDeadlineLabel: '23 dicembre alle 20:00',
  dateConfirmed: true,
  registrationReady: true,
  publicUrl: 'https://anilp-associazione-nazionale-infermieri-liberi-professionisti-1.s2.yapla.com/it/event-136374',
  registrationUrl: 'https://anilp-associazione-nazionale-infermieri-liberi-professionisti-1.s2.yapla.com/it/event-136374/register/anilp-nuove-diciture-in-fattura-dal-1-gennaio-2027/136374',
  embedUrl: '',
}

const yaplaHost = 'anilp-associazione-nazionale-infermieri-liberi-professionisti-1.s2.yapla.com'
export function isNewYaplaEventUrl(value: string) {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && url.hostname === yaplaHost && !url.port &&
      !url.username && !url.password && !url.search && !url.hash &&
      /^\/it\/event-[0-9]+\/?$/.test(url.pathname) &&
      /^\/it\/event-136374\/?$/.test(url.pathname)
  } catch { return false }
}
export function isFiscalRegistrationUrl(value: string) {
  try {
    const url = new URL(value)
    return url.protocol === "https:" && url.hostname === yaplaHost && !url.port && !url.username && !url.password && !url.search && !url.hash && url.pathname === "/it/event-136374/register/anilp-nuove-diciture-in-fattura-dal-1-gennaio-2027/136374"
  } catch { return false }
}
export function fiscalRegistrationOpen(now: number = Date.now()) {
  return fiscalWebinar.dateConfirmed && fiscalWebinar.registrationReady &&
    now < Date.parse(fiscalWebinar.registrationClosesAt) && isNewYaplaEventUrl(fiscalWebinar.publicUrl) && isFiscalRegistrationUrl(fiscalWebinar.registrationUrl)
}
