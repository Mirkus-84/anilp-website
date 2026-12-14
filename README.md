# ANILP Website

Sito web istituzionale di ANILP - Associazione Nazionale Infermieri Liberi Professionisti.

ANILP è stata costituita il 9 settembre 2026 e registrata presso l’Agenzia delle Entrate il 10 settembre 2026. Il sito presenta finalità, fondatori e cariche, documenti approvati e aggiornamenti istituzionali.

Sede legale: Via Mauro Macchi 8, Milano. Codice fiscale: `98033030150`. PEC: `associazione.anilp@pec.it`.

Quota associativa: 60 euro annui. Il valore è centralizzato in `src/data/site.ts`. La domanda è disponibile tramite il portale Yapla, ma non attribuisce automaticamente la qualifica di socio: l’ammissione richiede una delibera del Consiglio Direttivo. Le modalità di pagamento dipendono dalla campagna attiva e dalle indicazioni della Segreteria.

## Stack

- React + Vite
- TypeScript
- Tailwind CSS
- React Router
- Framer Motion
- Lucide React
- SEO base per pagina
- Configurazione pronta per Netlify/Vercel

## Installazione

```bash
npm install
```

## Avvio locale

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Preview build

```bash
npm run preview
```

## Deploy

Produzione Netlify:

- URL temporaneo: https://anilp-website.netlify.app
- Dominio configurato lato Netlify: https://www.anilp.it
- Site ID: `9b72471d-468c-4bb0-a6fe-e860069e7c31`

### Netlify

1. Eseguire `npm run build`.
2. Pubblicare la cartella `dist`.
3. Il file `netlify.toml` gestisce il fallback SPA verso `index.html`.

### Vercel

1. Importare il repository.
2. Framework preset: Vite.
3. Build command: `npm run build`.
4. Output directory: `dist`.

## Collegamento GitHub

```bash
git remote add origin https://github.com/NOME_UTENTE/anilp-website.git
git branch -M main
git push -u origin main
```

## Personalizzazioni future

- Loghi ufficiali: `public/Sfondo ANILP trasparente.png` per la home e `public/Sfondo ANILP monogramma trasparente.png` per header e footer. Percorsi in `src/components/Logo.tsx`.
- Il portale adesioni e area membri Yapla è disponibile alle pagine `/diventa-socio` e `/area-riservata` tramite incorporamento responsive attivabile dall’utente. Il link diretto di fallback è definito in `src/data/site.ts` (`yaplaMembersUrl`). La procedura di registrazione e gli eventuali pagamenti vengono eseguiti da Yapla, non dal frontend ANILP.
- Regolamenti, codice etico e modulistica dopo l’approvazione.
- Foto, biografie e profili LinkedIn dei soci fondatori, se autorizzati.
- Verifica organizzativa e legale delle informative in relazione ai processi dell’associazione e ai contratti con i fornitori.
- Social ufficiali.
- Calendario eventi, convenzioni approvate e area riservata quando effettivamente disponibili.

## Documenti pubblici

`public/documenti/statuto-anilp.pdf` è la copia digitale di 20 pagine, ripristinata dalla versione pubblicata prima del documento scansionato (commit `04fc72b`). Contiene i 26 articoli, senza firme, timbri o dati anagrafici privati. `public/documenti/atto-costitutivo-anilp.pdf` è una copia pubblica delle prime due pagine dell’originale registrato, con dati anagrafici privati e firme oscurati.

Non estrarre lo statuto firmato dall’originale registrato per pubblicarlo. Conservare l’originale solo nei sistemi documentali dell’associazione. Lo script richiede una copia digitale separata e rifiuta statuti con scansioni, immagini, allegati o annotazioni.

Per rigenerare le copie pubbliche (richiede Python e PyMuPDF):

```bash
python -m pip install pymupdf
python scripts/prepare-public-documents.py "PERCORSO/ANILP - Atto Costitutivo - Statuto.pdf" --digital-statute "PERCORSO/Statuto ANILP.docx.pdf"
```

Verificare visivamente entrambe le copie prima della pubblicazione.

Test di regressione per le protezioni sui documenti pubblici:

```bash
python scripts/test_prepare_public_documents.py
```

La sostituzione del PDF nel sito corrente non elimina le precedenti copie dallo storico Git o da altri archivi e deploy. L’eventuale rimozione storica richiede una procedura dedicata e coordinata con chi gestisce il repository e l’hosting.

## Icona del browser

La favicon `public/favicon-flame.svg` mostra la fiamma del logo ufficiale, senza l’asta sottostante. Il PNG originale `public/Logo ANILP solo fiamma no sfondo.png` è incorporato nell’SVG e rimane invariato. Il riferimento per tutte le pagine è in `index.html`.

Per rigenerarla: `node scripts/prepare-favicon.mjs`. Se cambiano le dimensioni o la composizione del PNG, aggiornare prima il viewport nello script.

## Anteprima dei link

Immagine: `public/anilp-social-preview-2026.png`, creata con lo strumento integrato ImageGen. Brief: logo ufficiale ANILP, fondo bianco, navy e teal, testo «Rappresentanza e tutela della libera professione infermieristica» e `www.anilp.it`, senza effetti commerciali.

I metadati Open Graph e Twitter sono in `index.html`, leggibili anche senza JavaScript. Dopo un aggiornamento, le piattaforme di condivisione possono mantenere una precedente anteprima in cache.

## Delegazioni

La pagina è temporaneamente nascosta: nessun collegamento nel menu o nella home. Il vecchio indirizzo reindirizza a `/chi-siamo` sia su Netlify sia nella navigazione React. Il componente resta disponibile per una futura riattivazione.

## Tipografia e navigazione

Inter Variable 4.1 è caricato localmente da `public/fonts/InterVariable.woff2`, senza richieste a servizi di font esterni. Licenza SIL Open Font License in `public/fonts/OFL.txt`; fonte ufficiale: https://rsms.me/inter/.

Il menu Associazione raccoglie Chi siamo, Soci fondatori, Organi associativi, Percorso costitutivo e Trasparenza. Le voci sono definite in `src/data/site.ts`. Il sottomenu desktop e il gruppo mobile utilizzano lo stesso componente accessibile `AssociationMenu`.

## Privacy e cookie

I testi sono in `src/data/policies.tsx`, con indice e data di aggiornamento in `src/pages/Policy.tsx`. Descrivono la configurazione aggiornata al 22 ottobre 2026: sito statico su Netlify, nessun tracciatore pubblicitario di prima parte, font locali e integrazione esterna Yapla solo a seguito di una scelta esplicita dell’utente. La pagina di iscrizione incorpora il portale Yapla con un iframe, che può impiegare propri cookie e trattare dati tecnici o di registrazione. Il modulo di contatto invia i dati a Netlify Forms tramite POST URL-encoded; il file `public/contact-form.html` registra il modulo `anilp-contact` e il campo honeypot. Le richieste sono consultabili nel pannello Forms. Le notifiche sono configurabili per info@anilp.it (il destinatario deve confermare l’indirizzo se richiesto da Netlify). L’email di conferma automatica al visitatore richiede un servizio di invio separato e non è attualmente attiva.

Riferimenti primari: [GDPR](https://www.garanteprivacy.it/il-testo-del-regolamento), [FAQ cookie del Garante](https://www.garanteprivacy.it/faq/cookie), [Data Processing Agreement Netlify](https://www.netlify.com/pdf/netlify-dpa.pdf).

Prima di aprire pubblicamente nuove campagne di adesione o pagamenti, verificare i documenti GDPR e la configurazione Yapla: processo di validazione del Consiglio Direttivo, modalità di incasso/rimborso, cookie e relativi consensi, fornitori e trasferimenti. Gli strumenti non necessari devono rimanere disattivati prima del consenso, ove richiesto. La configurazione attuale non richiede un banner per tracciatori assenti.

Il titolare deve verificare e documentare che gestione delle email, accessi autorizzati, cancellazione dei messaggi e contratti con hosting, posta e PEC siano coerenti con l’informativa. I tempi effettivi dei registri tecnici dipendono dalle condizioni del servizio di hosting: non sono stati attribuiti periodi arbitrari. L’attivazione delle adesioni richiederà un’informativa specifica.

## Integrazione Yapla — ottobre 2026

Il modulo esterno è ospitato da Yapla all'indirizzo definito nella costante `yaplaMembersUrl` (`src/data/site.ts`). Il componente `src/components/YaplaMemberEmbed.tsx`:

- non carica contenuti di terze parti finché l'utente non preme «Carica il portale Yapla»;
- usa un iframe a larghezza fluida e altezza adattata al viewport, senza bloccare login o pagamenti tramite un sandbox restrittivo;
- mostra sempre un link diretto per aprire Yapla in una scheda separata in caso di incompatibilità del browser, cookie di terze parti o restrizioni di embedding.

Yapla sconsiglia i siti monopagina integrati via iframe per le operazioni sensibili. Verificare manualmente l'intero flusso di registrazione su desktop e smartphone prima di promuovere la pagina. L'incorporamento non conferisce la qualifica di socio, che resta subordinata al Consiglio Direttivo.

## Collaudo del modulo di contatto

- Verificare che Netlify Forms abbia rilevato `anilp-contact` nel deploy di produzione e che le notifiche a info@anilp.it siano confermate.
- Eseguire un solo invio di prova con dati non sensibili; verificare la conferma in pagina, la presenza del messaggio tra le richieste verificate (oppure nella cartella spam) e la ricezione della notifica. Verificare che il Reply-To corrisponda al campo email.
- Controllare periodicamente il pannello Forms, limitare l’accesso agli incaricati, cancellare le copie non più necessarie in Netlify e nella posta e verificare il piano e il DPA applicabili. Non attivare servizi a pagamento senza autorizzazione.
