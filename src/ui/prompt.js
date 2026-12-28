import { createPromptSession, sendPrompt } from '../ai/prompt.js';
import { destroyInstance, formatError } from '../ai/common.js';

let session = null;
let busy = false;

function message(text, type = '') {
  const el = document.querySelector('#prompt-message');
  el.textContent = text;
  el.className = `message ${type}`;
}

function resetSession() {
  destroyInstance(session);
  session = null;
  document.querySelector('#prompt-run').disabled = true;
}

export function initPrompt() {
  document.querySelectorAll('[data-prompt-example]').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelector('#prompt-input').value = button.dataset.promptExample;
      document.querySelector('#prompt-output').textContent = '';
    });
  });

  document.querySelector('#prompt-prepare').addEventListener('click', async () => {
    if (busy) return;
    busy = true;
    document.querySelector('#prompt-prepare').disabled = true;
    resetSession();
    message('Preparazione del modello…');
    try {
      session = await createPromptSession(progress => {
        message(`Download modello: ${Math.round(progress * 100)}%`);
      });
      message('Sessione pronta.', 'success');
      document.querySelector('#prompt-run').disabled = false;
    } catch (error) {
      message(formatError(error), 'error');
    } finally {
      busy = false;
      document.querySelector('#prompt-prepare').disabled = false;
    }
  });

  document.querySelector('#prompt-run').addEventListener('click', async () => {
    if (busy || !session) return;
    busy = true;
    document.querySelector('#prompt-run').disabled = true;
    try {
      const answer = await sendPrompt(session, document.querySelector('#prompt-input').value);
      document.querySelector('#prompt-output').textContent = answer;
      message('Risposta generata.', 'success');
    } catch (error) {
      message(formatError(error), 'error');
    } finally {
      busy = false;
      document.querySelector('#prompt-run').disabled = !session;
    }
  });

  document.querySelector('#prompt-new').addEventListener('click', () => {
    resetSession();
    document.querySelector('#prompt-output').textContent = '';
    message('Sessione rilasciata. Preparane una nuova.');
  });

  document.querySelector('#prompt-copy').addEventListener('click', async () => {
    const text = document.querySelector('#prompt-output').textContent;
    if (!text) return message('Non c’è nulla da copiare.', 'error');
    try {
      await navigator.clipboard.writeText(text);
      message('Risposta copiata.', 'success');
    } catch {
      message('Impossibile accedere agli appunti.', 'error');
    }
  });

  window.addEventListener('pagehide', () => destroyInstance(session), { once: true });
}
