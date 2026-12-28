export async function getTranslatorAvailability(options) {
  if (!('Translator' in self)) return 'unsupported';
  return self.Translator.availability(options);
}

export async function createTranslator(options, onProgress = () => {}) {
  if (!('Translator' in self)) {
    throw new Error('Translator API non supportata da questo browser.');
  }

  return self.Translator.create({
    ...options,
    monitor(monitor) {
      monitor.addEventListener('downloadprogress', event => onProgress(event.loaded));
    }
  });
}

export async function translateText(translator, text) {
  if (!translator) throw new Error('Prima prepara il traduttore.');
  if (!text?.trim()) throw new Error('Inserisci un testo da tradurre.');
  return translator.translate(text.trim());
}
