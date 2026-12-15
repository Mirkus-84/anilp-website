import { ExternalLink, MonitorSmartphone, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { yaplaMembersUrl } from '../data/site'

export function YaplaMemberEmbed() {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#D9E1E8] bg-white shadow-lg shadow-slate-900/5">
      <div className="border-b border-[#D9E1E8] bg-[#F7F9FB] p-5 sm:p-6">
        <h2 className="text-xl font-bold text-[#1E2A44]">Portale adesioni e area membri</h2>
        <p className="mt-1 text-sm leading-6 text-[#475569]">
          Servizio gestito da Yapla. Presenta la domanda oppure accedi al tuo profilo.
        </p>
      </div>

      <div className="flex flex-col items-center px-6 py-10 text-center sm:py-14">
        <MonitorSmartphone className="h-11 w-11 text-[#087F7A]" aria-hidden="true" />
        <h3 className="mt-5 text-2xl font-bold text-[#1E2A44]">Accedi al portale ANILP</h3>
        <p className="mt-3 max-w-xl leading-7 text-[#475569]">
          Presenta la domanda di ammissione, scegli la modalità di pagamento
          oppure accedi al tuo profilo se hai già un account.
          La procedura si svolge direttamente sul portale ufficiale Yapla.
        </p>
        <a
          href={yaplaMembersUrl}
          className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#087F7A] px-6 py-3 font-bold text-white transition hover:bg-[#066B67] sm:w-auto"
        >
          Accedi al portale Yapla
          <ExternalLink className="h-5 w-5 shrink-0" aria-hidden="true" />
        </a>
        <p className="mt-4 max-w-xl text-sm leading-6 text-[#475569]">
          Verrai indirizzato alla pagina dedicata di Yapla per completare la procedura.
          Puoi tornare al sito ANILP con il pulsante Indietro del browser.
        </p>
        <p className="mt-6 flex max-w-xl items-start gap-2 text-left text-sm leading-6 text-[#64748B]">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            Prima di inserire i dati, consulta la nostra{' '}
            <Link to="/privacy-policy" className="font-semibold text-[#066B67] underline underline-offset-2">informativa privacy</Link>{' '}
            e le informazioni di Yapla.
          </span>
        </p>
      </div>
    </div>
  )
}
