import './style.css';
import { checkCapabilities } from './ui/status.js';
import { initSummarizer } from './ui/summarizer.js';
import { initLanguageDetector } from './ui/language-detector.js';
import { initTranslator } from './ui/translator.js';
import { initPrompt } from './ui/prompt.js';

document.querySelector('#app').innerHTML = `
  <main class="container">
    <header class="hero">
      <div>
        <p class="eyebrow">BROWSER-BASED AI LAB</p>
        <h1>Local AI Playground</h1>
        <p class="intro">Un piccolo laboratorio per sperimentare le API AI integrate nel browser.</p>
      </div>
      <span id="overall-status" class="status-pill checking">Controllo API…</span>
    </header>

    <section class="panel">
      <div class="section-heading">
        <div><p class="eyebrow">BROWSER CAPABILITIES</p><h2>Diagnostica</h2></div>
        <button id="refresh-diagnostics" class="button secondary">Aggiorna</button>
      </div>
      <div id="diagnostics" class="diagnostics"><p class="muted">Verifica delle API in corso…</p></div>
    </section>

    <section class="panel">
      <p class="eyebrow">MODULE 01</p><h2>Summarizer API</h2>
      <p class="muted">Genera un riassunto del testo inserito.</p>
      <div class="controls">
        <label>Lingua
          <select id="sum-language"></select>
        </label>
        <label>Tipo
          <select id="sum-type">
            <option value="tldr">TL;DR</option><option value="key-points">Punti chiave</option>
            <option value="teaser">Teaser</option><option value="headline">Titolo</option>
          </select>
        </label>
        <label>Lunghezza
          <select id="sum-length"><option value="short">Breve</option><option value="medium" selected>Media</option><option value="long">Lunga</option></select>
        </label>
        <label>Formato
          <select id="sum-format"><option value="plain-text">Testo</option><option value="markdown">Markdown</option></select>
        </label>
      </div>
      <label>Testo da riassumere<textarea id="sum-input" rows="5" placeholder="Incolla qui un testo…"></textarea></label>
      <div class="actions"><button id="sum-prepare" class="button secondary">Prepara modello</button><button id="sum-run" class="button" disabled>Genera riassunto</button></div>
      <p id="sum-message" class="message" aria-live="polite"></p>
      <label>Risultato<textarea id="sum-output" rows="4" readonly></textarea></label>
      <button id="sum-copy" class="button secondary">Copia risultato</button>
    </section>

    <section class="panel">
      <p class="eyebrow">MODULE 02</p><h2>Language Detector API</h2>
      <p class="muted">Rileva la lingua più probabile e mostra i punteggi restituiti dal browser.</p>
      <label>Testo da analizzare<textarea id="det-input" rows="4" placeholder="Scrivi o incolla un testo…"></textarea></label>
      <div class="actions"><button id="det-prepare" class="button secondary">Prepara modello</button><button id="det-run" class="button" disabled>Rileva lingua</button></div>
      <p id="det-message" class="message" aria-live="polite"></p>
      <div id="det-output" class="result" aria-live="polite"></div>
    </section>

    <section class="panel">
      <p class="eyebrow">MODULE 03</p><h2>Translator API</h2>
      <p class="muted">Rileva la lingua sorgente e traduci verso una lingua disponibile.</p>
      <label>Testo da tradurre<textarea id="tr-input" rows="4" placeholder="Inserisci il testo da tradurre…"></textarea></label>
      <div class="controls translator-controls">
        <div><span class="field-label">Lingua rilevata</span><strong id="tr-source">Non rilevata</strong></div>
        <label>Lingua di destinazione<select id="tr-target"></select></label>
      </div>
      <div class="actions"><button id="tr-detect" class="button secondary">1. Rileva lingua</button><button id="tr-run" class="button" disabled>2. Traduci</button></div>
      <p id="tr-message" class="message" aria-live="polite"></p>
      <label>Traduzione<textarea id="tr-output" rows="4" readonly></textarea></label>
      <button id="tr-copy" class="button secondary">Copia traduzione</button>
    </section>

    <section class="panel">
      <p class="eyebrow">MODULE 04</p><h2>Prompt API</h2>
      <p class="muted">Apri una sessione e invia istruzioni al modello linguistico del browser.</p>
      <div class="examples">
        <button class="chip" data-prompt-example="Spiegami in modo semplice che cosa sono le API AI integrate nel browser.">Spiega le API</button>
        <button class="chip" data-prompt-example="Riassumi i vantaggi e i limiti dell'intelligenza artificiale eseguita sul dispositivo.">Vantaggi e limiti</button>
        <button class="chip" data-prompt-example="Traduci in inglese: Sto sperimentando le API AI integrate nel browser.">Traduci una frase</button>
      </div>
      <label>Il tuo prompt<textarea id="prompt-input" rows="4" placeholder="Scrivi un'istruzione…"></textarea></label>
      <div class="actions"><button id="prompt-prepare" class="button secondary">Prepara modello</button><button id="prompt-run" class="button" disabled>Genera risposta</button><button id="prompt-new" class="button ghost">Nuova sessione</button></div>
      <p id="prompt-message" class="message" aria-live="polite"></p>
      <label>Risposta<textarea id="prompt-output" rows="5" readonly></textarea></label>
      <button id="prompt-copy" class="button secondary">Copia risposta</button>
    </section>

    <footer>Local AI Playground · Demo didattica · Nessun backend applicativo</footer>
  </main>
`;

initSummarizer();
initLanguageDetector();
initTranslator();
initPrompt();
checkCapabilities();

document.querySelector('#refresh-diagnostics').addEventListener('click', checkCapabilities);
