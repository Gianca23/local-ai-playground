import { createLanguageDetector, detectLanguage } from '../ai/language-detector.js';
import { createTranslator, getTranslatorAvailability, translateText } from '../ai/translator.js';
import { destroyInstance, formatError } from '../ai/common.js';

let detector = null;
let translator = null;
let detectedSource = null;
let busy = false;

const languageOptions = [
  ['en', 'English'], ['it', 'Italiano'], ['es', 'Español'],
  ['fr', 'Français'], ['de', 'Deutsch'], ['ja', '日本語']
];

function message(text, type = '') {
  const el = document.querySelector('#tr-message');
  el.textContent = text;
  el.className = `message ${type}`;
}

function clearTranslator() {
  destroyInstance(translator);
  translator = null;
  document.querySelector('#tr-run').disabled = true;
}

async function checkPair() {
  clearTranslator();
  const target = document.querySelector('#tr-target').value;
  if (!detectedSource) {
    message('Rileva prima la lingua del testo.');
    return;
  }
  if (detectedSource === target) {
    message('Il testo è già nella lingua selezionata.');
    return;
  }
  try {
    const availability = await getTranslatorAvailability({
      sourceLanguage: detectedSource,
      targetLanguage: target
    });
    const canTranslate = availability === 'available' || availability === 'downloadable';
    document.querySelector('#tr-run').disabled = !canTranslate;
    message(`Disponibilità coppia: ${availability}.`);
  } catch (error) {
    message(formatError(error), 'error');
  }
}

export function initTranslator() {
  const target = document.querySelector('#tr-target');
  for (const [value, label] of languageOptions) {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = label;
    target.append(option);
  }

  document.querySelector('#tr-detect').addEventListener('click', async () => {
    if (busy) return;
    const text = document.querySelector('#tr-input').value.trim();
    if (!text) return message('Inserisci un testo da analizzare.', 'error');
    busy = true;
    try {
      destroyInstance(detector);
      detector = await createLanguageDetector();
      const results = await detectLanguage(detector, text);
      detectedSource = results[0]?.detectedLanguage || null;
      document.querySelector('#tr-source').textContent = detectedSource || 'Non rilevata';
      if (!detectedSource) return message('Non è stato possibile rilevare la lingua.', 'error');
      message(`Lingua rilevata: ${detectedSource}.`, 'success');
      await checkPair();
    } catch (error) {
      message(formatError(error), 'error');
    } finally {
      busy = false;
    }
  });

  target.addEventListener('change', checkPair);
  document.querySelector('#tr-input').addEventListener('input', () => {
    detectedSource = null;
    document.querySelector('#tr-source').textContent = 'Non rilevata';
    clearTranslator();
    message('Testo modificato: rileva nuovamente la lingua.');
  });

  document.querySelector('#tr-run').addEventListener('click', async () => {
    if (busy) return;
    if (!detectedSource) return message('Rileva prima la lingua.', 'error');
    const targetLanguage = target.value;
    if (detectedSource === targetLanguage) return message('Lingua sorgente e destinazione coincidono.', 'error');
    busy = true;
    document.querySelector('#tr-run').disabled = true;
    try {
      destroyInstance(translator);
      translator = await createTranslator({
        sourceLanguage: detectedSource,
        targetLanguage
      }, progress => message(`Download modello: ${Math.round(progress * 100)}%`));
      const result = await translateText(translator, document.querySelector('#tr-input').value);
      document.querySelector('#tr-output').textContent = result;
      message('Traduzione completata.', 'success');
    } catch (error) {
      message(formatError(error), 'error');
    } finally {
      busy = false;
      document.querySelector('#tr-run').disabled = !translator;
    }
  });

  document.querySelector('#tr-copy').addEventListener('click', async () => {
    const text = document.querySelector('#tr-output').textContent;
    if (!text) return message('Non c’è nulla da copiare.', 'error');
    try {
      await navigator.clipboard.writeText(text);
      message('Traduzione copiata.', 'success');
    } catch {
      message('Impossibile accedere agli appunti.', 'error');
    }
  });

  window.addEventListener('pagehide', () => {
    destroyInstance(detector);
    destroyInstance(translator);
  }, { once: true });
}
