import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { associationPec, associationTaxCode, registeredOffice } from './site'

export type PolicySection = {
  id: string
  title: string
  content: ReactNode
}

export const policyUpdatedAt = '14 dicembre 2026'

const controllerDetails = (
  <dl className="mt-5 grid gap-4 border-l-2 border-[#087F7A] pl-5">
    <div><dt className="font-semibold text-[#1E2A44]">Titolare del trattamento</dt><dd>ANILP - Associazione Nazionale Infermieri Liberi Professionisti</dd></div>
    <div><dt className="font-semibold text-[#1E2A44]">Sede legale</dt><dd>{registeredOffice}</dd></div>
    <div><dt className="font-semibold text-[#1E2A44]">Codice fiscale</dt><dd>{associationTaxCode}</dd></div>
    <div><dt className="font-semibold text-[#1E2A44]">Contatti per la protezione dei dati</dt><dd><a href="mailto:info@anilp.it">info@anilp.it</a><br />PEC: <a href={`mailto:${associationPec}`}>{associationPec}</a></dd></div>
  </dl>
)

export const privacySections: PolicySection[] = [
  {
    id: 'titolare',
    title: 'Titolare e ambito dell’informativa',
    content: <>
      <p>Questa informativa, resa ai sensi dell’articolo 13 del Regolamento (UE) 2016/679 (GDPR), descrive il trattamento dei dati personali connesso alla consultazione di www.anilp.it e alle comunicazioni indirizzate all’associazione tramite i contatti pubblicati sul sito.</p>
      {controllerDetails}
      <p className="mt-5">Per la presentazione delle domande di ammissione e l’accesso all’area membri è disponibile il servizio esterno Yapla, accompagnato dall’informativa specifica MOD-02 resa consultabile prima della raccolta dei dati. Per la registrazione agli eventi, quando attivata, il portale Yapla presenta l’informativa specifica dell’evento prima della raccolta dei dati. Gli altri servizi che comportino nuovi trattamenti saranno accompagnati da informative specifiche alla loro attivazione.</p>
    </>,
  },
  {
    id: 'dati-trattati',
    title: 'Quali dati vengono trattati',
    content: <>
      <p><strong>Dati tecnici di navigazione.</strong> Per rendere disponibili le pagine, l’infrastruttura di hosting riceve informazioni quali indirizzo IP, data e ora della richiesta, indirizzo della pagina richiesta, caratteristiche del browser e del dispositivo, esito della richiesta. Questi dati possono essere presenti nei registri tecnici del fornitore per il funzionamento e la sicurezza del servizio.</p>
      <p><strong>Statistiche facoltative.</strong> Con il tuo consenso, Google Analytics 4 può trattare identificatori cookie pseudonimi, informazioni sul dispositivo, provenienza, pagine visitate e interazioni, incluso il clic verso il webinar. Non inviamo intenzionalmente dati inseriti nei moduli, nomi o indirizzi email. Il clic non equivale a una registrazione confermata.</p>
      <p><strong>Dati comunicati volontariamente.</strong> Scrivendo a info@anilp.it, eventi@anilp.it, presidenza@anilp.it o alla PEC, vengono trattati l’indirizzo del mittente, il nome eventualmente indicato, il contenuto della comunicazione e gli eventuali allegati inviati.</p>
      <p><strong>Modulo di contatto.</strong> Al momento dell’invio, nome, email e messaggio vengono trasmessi tramite HTTPS al servizio Netlify Forms, che raccoglie le richieste nel pannello riservato del sito e può inoltrarle via email alla segreteria ANILP. Il servizio può trattare informazioni tecniche per la sicurezza e il contrasto allo spam. I campi non sono salvati dall’applicazione nella memoria persistente del browser.</p>
      <p><strong>Portale adesioni e area membri Yapla.</strong> Nella pagina Diventa socio e nell’Area membri il contenuto Yapla viene caricato tramite iframe soltanto dopo una scelta esplicita dell’utente; in alternativa è disponibile un collegamento diretto al portale esterno. Una volta caricato, il browser si collega a Yapla e il gestore del servizio può trattare dati di navigazione, autenticazione, dati comunicati nei moduli e informazioni relative alle operazioni effettuate secondo le condizioni applicabili e l’informativa MOD-02 ANILP.</p>
      <p><strong>Informazioni istituzionali pubblicate.</strong> Il sito riporta i nomi dei fondatori e le cariche associative per rendere conoscibile la composizione degli organi. Le copie pubbliche dei documenti costitutivi escludono i dati anagrafici privati e le firme.</p>
      <p>Invitiamo a comunicare soltanto le informazioni pertinenti alla richiesta, evitando dati sanitari, dati di pazienti o altre informazioni riservate di terzi. Il sito non richiede questi dati.</p>
    </>,
  },
  {
    id: 'finalita',
    title: 'Finalità e basi giuridiche',
    content: <>
      <ul>
        <li><strong>Misurazione statistica delle visite:</strong> consenso revocabile, art. 6, par. 1, lett. a GDPR e art. 122 del Codice privacy; nessuna profilazione pubblicitaria.</li>
        <li><strong>Consultazione e sicurezza del sito:</strong> erogazione delle pagine, gestione degli errori e prevenzione di utilizzi illeciti. La base giuridica è il legittimo interesse alla disponibilità e alla sicurezza del servizio, ai sensi dell’articolo 6, paragrafo 1, lettera f), del GDPR.</li>
        <li><strong>Riscontro alle comunicazioni:</strong> risposta alle richieste di informazioni e alle manifestazioni di interesse inviate spontaneamente. La base giuridica è il legittimo interesse dell’associazione a gestire le relazioni istituzionali e le richieste ricevute, ai sensi dell’articolo 6, paragrafo 1, lettera f).</li>
        <li><strong>Informazione sulla governance:</strong> pubblicazione delle informazioni essenziali sulle cariche associative, sulla base del legittimo interesse alla trasparenza e alla riconoscibilità dell’associazione, ai sensi dell’articolo 6, paragrafo 1, lettera f).</li>
        <li><strong>Adempimenti obbligatori:</strong> ove applicabili, gestione degli obblighi previsti dalla legge, sulla base dell’articolo 6, paragrafo 1, lettera c).</li>
      </ul>
      <p>Il sito istituzionale non utilizza propri strumenti pubblicitari di profilazione né attiva automaticamente iscrizioni a newsletter. Le domande di ammissione sono trattate tramite il portale Yapla; il loro invio non attribuisce automaticamente la qualifica di socio, che richiede una deliberazione del Consiglio Direttivo secondo lo Statuto.</p>
    </>,
  },
  {
    id: 'conferimento',
    title: 'Natura del conferimento',
    content: <>
      <p>La consultazione delle pagine non richiede la compilazione di moduli o la creazione di un account. I dati tecnici sono necessari alla comunicazione tra il browser e il servizio di hosting.</p>
      <p>L’invio di comunicazioni è facoltativo. Un recapito valido e le informazioni necessarie a comprendere la richiesta consentono di fornire un riscontro; in loro assenza potrebbe non essere possibile rispondere. La compilazione può essere interrotta prima dell’invio. Il modulo non richiede la creazione di un account.</p>
    </>,
  },
  {
    id: 'destinatari',
    title: 'Destinatari e servizi utilizzati',
    content: <>
      <p>Le comunicazioni ricevute sono destinate alle persone incaricate dall’associazione di gestire la richiesta. Per il funzionamento del sito e della corrispondenza sono utilizzati fornitori di servizi di hosting, manutenzione tecnica, posta elettronica e PEC, nei limiti necessari alla prestazione del servizio e secondo il ruolo assunto nel trattamento.</p>
      <p>Per le domande di adesione e la gestione degli account viene utilizzato <strong>Yapla</strong>, piattaforma esterna raggiungibile anche attraverso il riquadro incorporato attivabile dall’utente. Per le finalità, i dati richiesti, i destinatari e la conservazione relativi alla gestione associativa, consulta il MOD-02 ANILP e le informazioni rese nel portale Yapla.</p>
      <p>Per le statistiche facoltative utilizziamo Google Analytics 4, fornito da Google Ireland Limited, secondo i <a href="https://business.safety.google/adsprocessorterms/">termini sul trattamento dei dati</a> applicabili. Ulteriori informazioni: <a href="https://policies.google.com/technologies/partner-sites?hl=it">come Google utilizza i dati dei siti partner</a>.</p>
      <p>Il sito è ospitato su <strong>Netlify</strong>, che fornisce anche la raccolta delle richieste di contatto, il filtraggio antispam e le notifiche configurate dall’associazione. Il trattamento svolto dal fornitore per conto del cliente è disciplinato dal suo <a href="https://www.netlify.com/pdf/netlify-dpa.pdf">Data Processing Agreement</a>; l’elenco dei subfornitori è consultabile nella <a href="https://www.netlify.com/legal/subprocessors/">documentazione ufficiale Netlify</a>.</p>
      <p>I dati contenuti nelle richieste private non vengono pubblicati o venduti. Possono essere comunicati alle autorità competenti quando previsto dalla legge o quando necessario per l’accertamento, l’esercizio o la difesa di un diritto.</p>
    </>,
  },
  {
    id: 'trasferimenti',
    title: 'Trasferimenti fuori dallo Spazio economico europeo',
    content: <>
      <p>L’utilizzo dell’infrastruttura globale di Netlify può comportare il trattamento di dati tecnici e dei dati inviati tramite il modulo di contatto in Paesi esterni allo Spazio economico europeo, inclusi gli Stati Uniti. Non è quindi garantita una localizzazione esclusivamente europea di tutti questi trattamenti.</p>
      <p>Google Analytics può comportare trasferimenti internazionali. Si applicano le garanzie previste dai termini sul trattamento di Google e dalla normativa applicabile; per informazioni sulle garanzie concretamente applicabili, contatta ANILP.</p>
      <p>Il Data Processing Agreement del fornitore prevede garanzie per i trasferimenti internazionali, incluse le clausole contrattuali tipo adottate dalla Commissione europea per i trasferimenti cui esse si applicano. Le relative condizioni sono consultabili nella <a href="https://www.netlify.com/pdf/netlify-dpa.pdf">documentazione contrattuale Netlify</a>. Per informazioni sulle garanzie applicabili ai dati che ti riguardano puoi contattare ANILP.</p>
    </>,
  },
  {
    id: 'conservazione',
    title: 'Criteri di conservazione',
    content: <>
      <p>Le comunicazioni, comprese le copie nel pannello Netlify Forms e nella posta istituzionale, sono conservate per il tempo necessario a gestire la richiesta e il seguito richiesto dall’interessato. ANILP verifica periodicamente le richieste conservate e provvede alla cancellazione delle copie non più necessarie. Una volta esaurita tale finalità, la conservazione è limitata alle informazioni necessarie per obblighi di legge o per l’accertamento, l’esercizio o la difesa di un diritto, tenendo conto dei termini applicabili al caso concreto.</p>
      <p>I dati tecnici seguono il ciclo di conservazione e cancellazione dell’infrastruttura di hosting, in funzione delle esigenze di erogazione, diagnostica e sicurezza del servizio. Il sito non conserva copie dei registri tecnici per finalità di marketing. Le statistiche facoltative sono conservate in Google Analytics secondo i termini configurati nella proprietà; i dati aggregati possono essere disponibili più a lungo. La preferenza cookie è memorizzata per 180 giorni.</p>
      <p>I nomi e le cariche pubblicati sono mantenuti per l’informazione istituzionale sulla composizione degli organi e, quando pertinente, sulla storia dell’associazione. I dati inesatti o non più pertinenti devono essere aggiornati o rimossi. Puoi richiedere informazioni sui criteri applicati alla tua specifica comunicazione utilizzando i contatti del titolare.</p>
    </>,
  },
  {
    id: 'sicurezza-cookie',
    title: 'Sicurezza, cookie e collegamenti esterni',
    content: <>
      <p>La connessione al sito utilizza HTTPS. Il modulo utilizza Netlify Forms per raccogliere le richieste lato server, con protezione antispam e accesso al pannello riservato agli utenti autorizzati. Non inviare dati sanitari o informazioni riservate di terzi.</p>
      <p>Il sito non installa cookie pubblicitari o di profilazione. Google Analytics è caricato solo dopo il consenso alle statistiche. Le informazioni dettagliate sono nella <Link to="/cookie-policy">Cookie Policy</Link>.</p>
      <p>Il portale Yapla è incorporabile nelle pagine Diventa socio, Area membri e Webinar (quando le iscrizioni sono attive), ma non viene caricato automaticamente: il caricamento avviene solo su esplicita richiesta dell’utente. Da quel momento il servizio esterno può utilizzare cookie tecnici e altri strumenti secondo le sue informative. È sempre disponibile un collegamento per aprire Yapla in una scheda separata.</p>
    </>,
  },
  {
    id: 'diritti',
    title: 'I tuoi diritti e come esercitarli',
    content: <>
      <p>Nei casi e alle condizioni previsti dagli articoli 15-22 del GDPR, puoi chiedere:</p>
      <ul>
        <li>accesso ai dati personali e alle informazioni sul loro trattamento;</li>
        <li>rettifica dei dati inesatti e integrazione di quelli incompleti;</li>
        <li>cancellazione dei dati e limitazione del trattamento;</li>
        <li>portabilità, quando il trattamento automatizzato si basa sul consenso o su un contratto;</li>
        <li>opposizione ai trattamenti fondati sul legittimo interesse, per motivi connessi alla tua situazione particolare.</li>
      </ul>
      <p>Quando un trattamento è fondato sul consenso, puoi revocarlo senza pregiudicare la liceità del trattamento precedente. Puoi revocare o modificare il consenso alle statistiche in qualsiasi momento tramite Preferenze cookie nel piè di pagina.</p>
      <p>Invia la richiesta a <a href="mailto:info@anilp.it?subject=Esercizio%20diritti%20privacy">info@anilp.it</a> oppure a <a href={`mailto:${associationPec}`}>{associationPec}</a>, indicando gli elementi necessari a individuare la comunicazione o i dati interessati. Se necessario, potranno essere richieste informazioni proporzionate per verificare l’identità del richiedente.</p>
      <p>Il riscontro è fornito senza ingiustificato ritardo e, di regola, entro un mese dalla ricezione. Nei casi previsti dal GDPR il termine può essere prorogato di ulteriori due mesi, con comunicazione dei motivi entro il primo mese. L’esercizio dei diritti è in linea di principio gratuito, fatte salve le eccezioni previste dalla normativa.</p>
    </>,
  },
  {
    id: 'reclamo',
    title: 'Reclamo all’autorità di controllo',
    content: <>
      <p>Se ritieni che il trattamento dei tuoi dati personali violi la normativa, puoi proporre reclamo al Garante per la protezione dei dati personali, ai sensi dell’articolo 77 del GDPR, o all’autorità di controllo competente. Resta fermo il diritto di ricorrere all’autorità giudiziaria.</p>
      <p>Le modalità e la modulistica sono disponibili nella pagina <a href="https://www.garanteprivacy.it/diritti/come-agire-per-tutelare-i-tuoi-dati-personali/reclamo">Come presentare un reclamo al Garante</a>.</p>
    </>,
  },
  {
    id: 'aggiornamenti',
    title: 'Aggiornamenti e riferimenti',
    content: <>
      <p>L’informativa sarà aggiornata in caso di modifiche ai servizi o ai trattamenti descritti. La data riportata in questa pagina identifica la versione pubblicata. Eventuali nuove raccolte di dati saranno illustrate prima della loro attivazione.</p>
      <p>Riferimenti: <a href="https://www.garanteprivacy.it/il-testo-del-regolamento">Regolamento (UE) 2016/679</a>, normativa nazionale applicabile e <a href="https://www.garanteprivacy.it/home/i-miei-diritti/diritti">informazioni del Garante sui diritti degli interessati</a>.</p>
    </>,
  },
]

export const cookieSections: PolicySection[] = [
  {
    id: 'ambito-cookie',
    title: 'Ambito e titolare',
    content: <>
      <p>Questa informativa descrive l’utilizzo di cookie e di altri strumenti di memorizzazione o tracciamento su www.anilp.it. Va letta insieme alla <Link to="/privacy-policy">Privacy Policy</Link>, che illustra il trattamento dei dati tecnici di navigazione e delle comunicazioni inviate all’associazione.</p>
      {controllerDetails}
    </>,
  },
  {
    id: 'cosa-sono',
    title: 'Che cosa sono cookie e strumenti di tracciamento',
    content: <>
      <p>I cookie sono piccoli file di testo che un sito può memorizzare nel browser e leggere durante visite successive. Possono essere utilizzati per funzioni tecniche oppure per finalità di analisi, pubblicità e profilazione. Altri strumenti, come pixel, identificatori persistenti e alcune forme di accesso alla memoria del dispositivo, possono perseguire finalità analoghe.</p>
      <p>La classificazione dipende dalla finalità effettiva dello strumento, non soltanto dal nome o dalla durata. I cookie di terze parti possono essere collegati a contenuti o servizi incorporati provenienti da domini diversi da quello visitato.</p>
    </>,
  },
  {
    id: 'configurazione',
    title: 'Strumenti presenti sul sito',
    content: <>
      <p><strong>Le pagine istituzionali ANILP caricano Google Analytics solo con consenso; non installano strumenti pubblicitari o di profilazione.</strong> Il portale esterno Yapla è disponibile come contenuto incorporato, ma viene caricato soltanto su richiesta dell’utente. Dal momento del caricamento Yapla potrebbe utilizzare cookie e altri strumenti necessari all’autenticazione, all’invio delle domande o alle funzioni del servizio; per i dettagli occorre consultare le informative del fornitore e il MOD-02 ANILP.</p>
      <ul>
        <li><strong>Cookie tecnici dell’applicazione istituzionale:</strong> la preferenza relativa alle statistiche è memorizzata localmente per 180 giorni mediante anilp-analytics-choice-v1. L’accesso ai membri è gestito sul portale Yapla, che può impiegare propri cookie tecnici una volta aperto o caricato.</li>
        <li><strong>Cookie e strumenti di analisi:</strong> Google Analytics 4 può impostare _ga e _ga_* per distinguere browser e sessioni, con durata configurata di 180 giorni senza rinnovo automatico. Il tag viene bloccato fino al consenso.</li>
        <li><strong>Cookie pubblicitari e di profilazione:</strong> non utilizzati.</li>
        <li><strong>Contenuti incorporati:</strong> iframe Yapla opzionale sulle pagine di adesione, area membri e webinar (quando disponibile), attivato su richiesta.</li>
        <li><strong>Memoria persistente del browser:</strong> l’applicazione memorizza la sola preferenza statistica in localStorage e non salva i campi del modulo di contatto.</li>
      </ul>
      <p>Le immagini e il carattere tipografico del sito istituzionale sono serviti dal dominio ANILP. Per nome, durata e finalità degli eventuali cookie impostati da Yapla dopo il caricamento del suo contenuto occorre fare riferimento alle informazioni e ai controlli forniti dal servizio esterno.</p>
      <p>L’hosting può trattare dati tecnici necessari alla consegna delle pagine e alla sicurezza, come l’indirizzo IP. Questi trattamenti non dipendono dall’installazione di cookie e sono descritti nella <Link to="/privacy-policy#dati-trattati">Privacy Policy</Link>.</p>
    </>,
  },
  {
    id: 'consenso',
    title: 'Consenso e banner',
    content: <>
      <p>La navigazione ordinaria del sito ANILP non attiva l’iframe di terze parti. Il contenuto Yapla viene caricato solo quando il visitatore sceglie esplicitamente di caricare il portale o il modulo; questa scelta di visualizzazione non sostituisce l’eventuale raccolta di consenso richiesta per strumenti non essenziali del fornitore. La configurazione dei cookie e dei relativi consensi va verificata nel portale Yapla prima dell’apertura al pubblico.</p>
      <p>Al primo accesso, una finestra di dialogo presenta la scelta tra accettare e rifiutare le statistiche con pari evidenza. È possibile chiuderla con la X per continuare senza statistiche, oppure consultare le informative prima di scegliere. Il rifiuto e la chiusura non impediscono l’accesso ai servizi. Dal collegamento Preferenze cookie nel piè di pagina puoi cambiare scelta e revocare il consenso; la revoca interrompe le misurazioni future e rimuove i cookie Analytics accessibili sul dominio. Non modifica i dati già trattati lecitamente. Il consenso su ANILP non equivale automaticamente al consenso sul portale Yapla.</p>
    </>,
  },
  {
    id: 'browser-link',
    title: 'Browser, email e servizi esterni',
    content: <>
      <p>La cache delle pagine, la cronologia, l’autocompletamento dei campi e le bozze del programma di posta sono funzionalità del browser o dei servizi scelti dall’utente; non costituiscono sistemi di profilazione installati dal sito ANILP.</p>
      <p>Il modulo di contatto invia la richiesta a Netlify Forms solo quando l’utente seleziona Invia richiesta. Il modulo non introduce cookie di profilazione; è sempre possibile usare il collegamento email diretto. I link a siti esterni portano al servizio di destinazione; l’eccezione è l’iframe Yapla, che viene caricato soltanto dopo la scelta esplicita del visitatore e può implicare un trattamento tecnico da parte del fornitore.</p>
      <p>Puoi comunque gestire i cookie e i dati dei siti nelle impostazioni del tuo browser. Le guide ufficiali sono disponibili per <a href="https://support.google.com/chrome/answer/95647?hl=it">Google Chrome</a>, <a href="https://support.mozilla.org/it/kb/Eliminare%20i%20cookie">Mozilla Firefox</a> e <a href="https://support.apple.com/it-it/105082">Safari</a>.</p>
    </>,
  },
  {
    id: 'contatti-riferimenti',
    title: 'Contatti, aggiornamenti e riferimenti',
    content: <>
      <p>Per chiarimenti puoi scrivere a <a href="mailto:info@anilp.it">info@anilp.it</a> o alla PEC <a href={`mailto:${associationPec}`}>{associationPec}</a>. Le modalità per esercitare i diritti sui dati personali sono illustrate nella <Link to="/privacy-policy#diritti">Privacy Policy</Link>.</p>
      <p>La data riportata in questa pagina identifica la versione dell’informativa, che sarà aggiornata quando cambieranno gli strumenti utilizzati dal sito.</p>
      <p>Riferimenti: articolo 122 del Codice in materia di protezione dei dati personali, Regolamento (UE) 2016/679 e <a href="https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/9677876">Linee guida del Garante su cookie e altri strumenti di tracciamento del 10 giugno 2021</a>. Sono disponibili anche le <a href="https://www.garanteprivacy.it/faq/cookie">FAQ ufficiali sui cookie</a>.</p>
    </>,
  },
]
