export const DEFAULT_SUMMARIZER_OPTIONS = {
  type: 'tldr',
  format: 'plain-text',
  length: 'medium',
  expectedInputLanguages: ['en'],
  expectedContextLanguages: ['en'],
  outputLanguage: 'en'
};

export async function getSummarizerAvailability(options = DEFAULT_SUMMARIZER_OPTIONS) {
  if (!('Summarizer' in self)) return 'unsupported';
  return self.Summarizer.availability(options);
}

export async function createSummarizer(options = DEFAULT_SUMMARIZER_OPTIONS, onProgress = () => {}) {
  if (!('Summarizer' in self)) {
    throw new Error('Summarizer API non supportata da questo browser.');
  }

  return self.Summarizer.create({
    ...options,
    monitor(monitor) {
      monitor.addEventListener('downloadprogress', event => onProgress(event.loaded));
    }
  });
}

export async function summarizeText(session, text) {
  if (!session) throw new Error('Prima prepara il modello.');
  if (!text?.trim()) throw new Error('Inserisci un testo da riassumere.');
  return session.summarize(text.trim());
}
