# Local AI Playground

Piccola applicazione didattica realizzata con Vite e JavaScript vanilla per sperimentare le API di Chrome Built-in AI direttamente dal browser.

## Funzionalità

- **Diagnostica**: verifica il supporto e la disponibilità delle API.
- **Summarizer API**: crea un riassunto del testo.
- **Language Detector API**: prova a identificare la lingua di un testo.
- **Translator API**: traduce un testo tra lingue supportate dal browser.
- **Prompt API**: invia istruzioni a una sessione di modello linguistico locale.

Non è previsto un backend: le chiamate vengono effettuate dal browser. La disponibilità dipende dalla versione di Chrome, dalle funzionalità abilitate, dal dispositivo e dai modelli disponibili.

## Requisiti

- Node.js e npm.
- Una versione di Chrome che esponga le API sperimentali utilizzate.
- Connessione Internet iniziale, se il browser deve scaricare i modelli.

## Avvio su Windows / PowerShell

Apri PowerShell nella cartella del progetto:

```powershell
npm install
npm run dev
```

Apri l'indirizzo mostrato da Vite, normalmente:

```text
http://localhost:5173/
```

Per verificare la build:

```powershell
npm run build
npm run preview
```

## Come provare le funzionalità

1. Apri la pagina in Chrome.
2. Attendi il completamento della diagnostica.
3. Se un modello risulta `downloadable`, premi il pulsante di preparazione nella relativa sezione.
4. Attendi il completamento del download.
5. Inserisci un testo e prova la funzionalità.

Il primo utilizzo può richiedere il download di un modello. La disponibilità non è garantita su tutti i dispositivi.

## Test offline

Dopo aver scaricato i modelli:

1. Chiudi la pagina.
2. Disconnetti temporaneamente il computer da Internet.
3. Riapri `http://localhost:5173/` mentre il server Vite è ancora in esecuzione.
4. Controlla la diagnostica e prova le funzionalità.

La pagina locale può continuare a funzionare senza Internet, ma il comportamento delle API dipende dalla cache dei modelli, dalle policy del browser e dalla specifica implementazione. Non considerare il funzionamento offline garantito finché non è stato verificato sul dispositivo di destinazione.

## Stati mostrati

- `available`: modello/API disponibile.
- `downloadable`: il browser indica che il modello può essere scaricato.
- `downloading`: download in corso.
- `unavailable`: API presente ma non disponibile nella configurazione corrente.
- `unsupported`: API non esposta dal browser.
- `error`: il controllo ha generato un errore.

## Note tecniche e limiti

- Le API Built-in AI sono soggette a cambiamenti e disponibilità sperimentale.
- Il supporto di una lingua può variare da un'API all'altra. Per esempio, il fatto che Language Detector riconosca l'italiano non implica che il Summarizer sia disponibile in italiano.
- Il progetto usa `textContent` per visualizzare contenuti generati o rilevati, evitando di interpretarli come HTML.
- Le sessioni create dalle API vengono distrutte quando non servono più e durante la chiusura della pagina, quando l'istanza espone `destroy()`.
- Il progetto è una demo didattica, non un sistema di produzione.

## Struttura

```text
local-ai-playground/
├── index.html
├── package.json
├── README.md
└── src/
    ├── ai/
    │   ├── common.js
    │   ├── summarizer.js
    │   ├── language-detector.js
    │   ├── translator.js
    │   └── prompt.js
    ├── ui/
    │   ├── status.js
    │   ├── summarizer.js
    │   ├── language-detector.js
    │   ├── translator.js
    │   └── prompt.js
    ├── main.js
    └── style.css
```
