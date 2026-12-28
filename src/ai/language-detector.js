export async function getLanguageDetectorAvailability() {
  if (!('LanguageDetector' in self)) return 'unsupported';
  return self.LanguageDetector.availability();
}

export async function createLanguageDetector(onProgress = () => {}) {
  if (!('LanguageDetector' in self)) {
    throw new Error('Language Detector API non supportata da questo browser.');
  }

  return self.LanguageDetector.create({
    monitor(monitor) {
      monitor.addEventListener('downloadprogress', event => onProgress(event.loaded));
    }
  });
}

export async function detectLanguage(detector, text) {
  if (!detector) throw new Error('Prima prepara il rilevatore.');
  if (!text?.trim()) throw new Error('Inserisci un testo da analizzare.');
  return detector.detect(text.trim());
}
