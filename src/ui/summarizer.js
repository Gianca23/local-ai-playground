import { createSummarizer, summarizeText, DEFAULT_SUMMARIZER_OPTIONS } from '../ai/summarizer.js';
import { destroyInstance, formatError } from '../ai/common.js';

let session = null;
let busy = false;

const languages = [
  ['en', 'English'],
  ['it', 'Italiano (sperimentale)'],
  ['es', 'Spanish'],
  ['fr', 'French'],
  ['de', 'German'],
  ['ja', 'Japanese']
];

function optionsFromUI() {
  const language = document.querySelector('#sum-language').value;
  return {
    ...DEFAULT_SUMMARIZER_OPTIONS,
    type: document.querySelector('#sum-type').value,
    length: document.querySelector('#sum-length').value,
    format: document.querySelector('#sum-format').value,
    expectedInputLanguages: [language],
    expectedContextLanguages: [language],
    outputLanguage: language
  };
}

function message(text, type = '') {
  const el = document.querySelector('#sum-message');
  el.textContent = text;
  el.className = `message ${type}`;
}

function setBusy(value) {
  busy = value;
  document.querySelector('#sum-prepare').disabled = value;
  document.querySelector('#sum-run').disabled = value || !session;
}

export function initSummarizer() {
  const lang = document.querySelector('#sum-language');
  for (const [value, label] of languages) {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = label;
    lang.append(option);
  }

  document.querySelector('#sum-prepare').addEventListener('click', async () => {
    if (busy) return;
    setBusy(true);
    destroyInstance(session);
    session = null;
    message('Preparazione del modello…');
    try {
      session = await createSummarizer(optionsFromUI(), progress => {
        message(`Download modello: ${Math.round(progress * 100)}%`);
      });
      message('Modello pronto.');
      document.querySelector('#sum-run').disabled = false;
    } catch (error) {
      message(formatError(error), 'error');
    } finally {
      setBusy(false);
      document.querySelector('#sum-run').disabled = !session;
    }
  });

  document.querySelector('#sum-run').addEventListener('click', async () => {
    if (!session || busy) return;
    setBusy(true);
    try {
      const result = await summarizeText(session, document.querySelector('#sum-input').value);
      document.querySelector('#sum-output').textContent = result;
      message('Riassunto completato.', 'success');
    } catch (error) {
      message(formatError(error), 'error');
    } finally {
      setBusy(false);
      document.querySelector('#sum-run').disabled = !session;
    }
  });

  document.querySelector('#sum-copy').addEventListener('click', async () => {
    const text = document.querySelector('#sum-output').textContent;
    if (!text) return message('Non c’è nulla da copiare.', 'error');
    try {
      await navigator.clipboard.writeText(text);
      message('Risultato copiato.', 'success');
    } catch {
      message('Impossibile accedere agli appunti.', 'error');
    }
  });

  document.querySelector('#sum-language').addEventListener('change', () => {
    destroyInstance(session);
    session = null;
    document.querySelector('#sum-run').disabled = true;
    message('Lingua modificata: prepara nuovamente il modello.');
  });

  window.addEventListener('pagehide', () => destroyInstance(session), { once: true });
}
