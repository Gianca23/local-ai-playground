import { createLanguageDetector, detectLanguage } from '../ai/language-detector.js';
import { destroyInstance, formatError } from '../ai/common.js';

let detector = null;
let busy = false;

function message(text, type = '') {
  const el = document.querySelector('#det-message');
  el.textContent = text;
  el.className = `message ${type}`;
}

export function initLanguageDetector() {
  document.querySelector('#det-prepare').addEventListener('click', async () => {
    if (busy) return;
    busy = true;
    const button = document.querySelector('#det-prepare');
    button.disabled = true;
    destroyInstance(detector);
    detector = null;
    message('Preparazione del rilevatore…');
    try {
      detector = await createLanguageDetector(progress => {
        message(`Download modello: ${Math.round(progress * 100)}%`);
      });
      message('Rilevatore pronto.', 'success');
      document.querySelector('#det-run').disabled = false;
    } catch (error) {
      message(formatError(error), 'error');
    } finally {
      busy = false;
      button.disabled = false;
    }
  });

  document.querySelector('#det-run').addEventListener('click', async () => {
    if (!detector || busy) return;
    busy = true;
    const button = document.querySelector('#det-run');
    button.disabled = true;
    try {
      const results = await detectLanguage(detector, document.querySelector('#det-input').value);
      const output = document.querySelector('#det-output');
      output.replaceChildren();
      if (!results.length) {
        output.textContent = 'Nessuna lingua identificata.';
      } else {
        for (const item of results.slice(0, 5)) {
          const line = document.createElement('p');
          const confidence = Number.isFinite(item.confidence)
            ? `${(item.confidence * 100).toFixed(2)}%`
            : 'n/d';
          line.textContent = `${item.detectedLanguage} — confidenza ${confidence}`;
          output.append(line);
        }
      }
      message('Analisi completata.', 'success');
    } catch (error) {
      message(formatError(error), 'error');
    } finally {
      busy = false;
      button.disabled = false;
    }
  });

  window.addEventListener('pagehide', () => destroyInstance(detector), { once: true });
}
