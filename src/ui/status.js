import {
  getSummarizerAvailability
} from '../ai/summarizer.js';
import {
  getLanguageDetectorAvailability
} from '../ai/language-detector.js';
import {
  getTranslatorAvailability
} from '../ai/translator.js';
import {
  getPromptAvailability
} from '../ai/prompt.js';

const labels = {
  available: 'Disponibile',
  downloadable: 'Da scaricare',
  downloading: 'Download in corso',
  unavailable: 'Non disponibile',
  unsupported: 'Non supportata',
  error: 'Errore'
};

function statusClass(status) {
  return ['available', 'downloadable', 'downloading', 'unavailable', 'unsupported', 'error'].includes(status)
    ? status
    : 'unknown';
}

async function safeCheck(check) {
  try {
    return await check();
  } catch (error) {
    console.warn('Diagnostica API:', error);
    return 'error';
  }
}

export async function checkCapabilities() {
  const root = document.querySelector('#diagnostics');
  const overall = document.querySelector('#overall-status');
  if (!root || !overall) return;

  overall.textContent = 'Controllo API…';
  overall.className = 'status-pill checking';

  const checks = [
    ['Summarizer API', () => getSummarizerAvailability()],
    ['Language Detector API', () => getLanguageDetectorAvailability()],
    ['Translator API', () => getTranslatorAvailability({ sourceLanguage: 'en', targetLanguage: 'it' })],
    ['Prompt API', () => getPromptAvailability()]
  ];

  const results = await Promise.all(checks.map(async ([name, check]) => ({
    name,
    status: await safeCheck(check)
  })));

  root.replaceChildren();
  for (const result of results) {
    const item = document.createElement('div');
    item.className = 'diagnostic-item';
    const name = document.createElement('span');
    name.textContent = result.name;
    const value = document.createElement('span');
    value.className = `status-pill ${statusClass(result.status)}`;
    value.textContent = labels[result.status] || result.status;
    item.append(name, value);
    root.append(item);
  }

  const supported = results.filter(item => item.status !== 'unsupported' && item.status !== 'error').length;
  overall.textContent = `${supported}/${results.length} API rilevate`;
  overall.className = 'status-pill ' + (supported === results.length ? 'available' : 'checking');
}
