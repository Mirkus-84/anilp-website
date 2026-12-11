# Webinar fiscale ANILP — Giovanni Anelli, 23 dicembre 2026

**Stato: BOZZA NON PUBBLICATA.** La data del 23 dicembre era una proposta del relatore, l'orario 21:00–22:00 è ripreso dal webinar precedente. Confermare data, orario, disponibilità e gratuità prima di aprire le iscrizioni. Nessun link Meet o ID Yapla è ancora stato assegnato.

## Configurazione dell'evento

- Titolo: ANILP — Nuove diciture in fattura dal 1° gennaio 2027.
- Relatore: Giovanni Anelli. Organizzatore: ANILP. Contatto: eventi@anilp.it.
- Data proposta: 23/12/2026, 21:00–22:00 Europe/Rome.
- Online, gratuito (da confermare), iscrizione individuale anche per non soci.
- Descrizione: un incontro di aggiornamento fiscale sulle nuove diciture in fattura dal 2027, con attenzione alle ricadute operative per gli infermieri libero-professionisti. Programma indicativo: aggiornamenti, applicazioni pratiche, domande.
- Impiegare la funzione Duplica sul precedente evento 134712, mantenendo il nuovo evento non pubblicato. Verificare che non siano copiati iscritti, pagamenti, date, codice o collegamento precedente.
- Apertura: solo dopo approvazione della data, configurazione integrale e collaudo; chiusura all'inizio del nuovo evento.

## Modulo

Replicare il modulo del 3 dicembre con nome, cognome, email e presa visione dell'informativa eventi obbligatori; provincia, situazione professionale e appartenenza ad ANILP facoltativi. Telefono solo se necessario, facoltativo. Non chiedere documenti, codice fiscale, pagamento o consenso marketing obbligatorio. Nessuna iscrizione automatica ad ANILP o alla newsletter. Verificare le condizioni di privacy e conservazione già approvate.

## Comunicazioni

Prima dell'attivazione inserire il titolo, data e orario confermati, il nuovo collegamento Meet e i dati ufficiali dell'associazione. Non inviare bozze o placeholder.

1. Conferma iscrizione — immediata. Oggetto: Iscrizione confermata | Webinar ANILP — Nuove diciture in fattura. Testo: Grazie per esserti iscritto al webinar ANILP con Giovanni Anelli. Ti aspettiamo il 23 dicembre dalle 21 alle 22. Conserva il collegamento per partecipare e le istruzioni ricevute. Per informazioni: eventi@anilp.it.
2. Promemoria D−1 — 22 dicembre. Oggetto: Domani il webinar fiscale ANILP. Testo: Ti ricordiamo l'appuntamento di domani alle 21 con Giovanni Anelli. Inserire data, orario e collegamento verificati.
3. Promemoria D0 — 23 dicembre. Oggetto: Ci vediamo questa sera alle 21! | Webinar ANILP. Testo: Questa sera parleremo di nuove diciture in fattura dal 2027. Inserire data, orario e collegamento verificati. La conferma immediata deve contenere il link anche per gli iscritti dell'ultimo giorno.
4. Ringraziamento D+1 — 24 dicembre. Oggetto: Grazie per aver partecipato al webinar ANILP. Testo: Grazie per aver condiviso questo momento di aggiornamento. Scopri le prossime iniziative e, se desideri, il percorso per diventare socio su https://www.anilp.it/diventa-socio. Nessuna iscrizione automatica o affermazione di presenza effettiva non verificata.
5. Annullamento — su cancellazione. Oggetto: Iscrizione annullata | Webinar ANILP. Testo: La tua iscrizione è stata annullata. Per chiarimenti: eventi@anilp.it.

Replicare le impostazioni del precedente flusso: 5 comunicazioni attive su 10; altre disattivate. Controllare calendario, destinatari, trigger e copie amministrative, senza riattivare messaggi inattesi. Orario effettivo dei promemoria da verificare in Yapla.

## Collegamento al sito

La pagina separata /webinar-fatturazione-2027 riusa la pagina Webinar esistente. La pagina /webinar e i vecchi shortlink rimangono invariati. In src/data/fiscalWebinar.ts sono inizialmente vuoti publicUrl/embedUrl e disabilitati dateConfirmed/registrationReady. Inserire esclusivamente gli URL pubblici effettivi forniti da Yapla e l'iframe effettivamente compatibile. Se non compatibile, non mostrare l'iframe. Il nuovo link non può identificare l'evento 134712. Attivare le iscrizioni solo a verifiche concluse. Aggiornare anche titolo, date, orari e indicazioni nel calendario pubblico in caso di variazioni.

## Gate prima della pubblicazione

- [ ] Data e programma confermati dal relatore, piattaforma e capienza verificate.
- [ ] Nuovo Meet reale intestato all'organizzazione corretta; nessun invito ai vecchi iscritti.
- [ ] Evento Yapla distinto, non pubblicato durante la preparazione, 0 partecipanti iniziali.
- [ ] Modulo e informativa verificati, tariffa 0 euro; nessuna richiesta di pagamento.
- [ ] Tutte le email e l'allegato calendario: nuova data, fuso, durata e nuovo link; nessun riferimento errato al 3 dicembre.
- [ ] Iscrizione sintetica autorizzata, ricevuta della conferma, verifica registrazione e gestione dell'annullamento; eliminare il test se appropriato.
- [ ] Controllo desktop e mobile; consenso analytics rispettato; modulo Yapla incorporato solo su richiesta.
- [ ] Link pubblico reale e funzionante; pubblicazione sito ed evento soltanto dopo i gate.
- [ ] Locandina con logo ufficiale; messaggi promozionali e condivisione soltanto dopo disponibilità del link.

## Verifiche di sviluppo

11 dicembre 2026: revisione separata del sito sull'Acer. npm run lint e npm run build superati con test del consenso analytics; nessuna modifica o pubblicazione in produzione. Il collaudo Yapla end-to-end rimane da eseguire.
