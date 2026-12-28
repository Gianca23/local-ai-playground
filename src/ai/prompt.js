const PROMPT_OPTIONS = {
  expectedInputs: [{ type: 'text' }],
  expectedOutputs: [{ type: 'text' }]
};

export async function getPromptAvailability() {
  if (!('LanguageModel' in self)) return 'unsupported';
  return self.LanguageModel.availability(PROMPT_OPTIONS);
}

export async function createPromptSession(onProgress = () => {}) {
  if (!('LanguageModel' in self)) {
    throw new Error('Prompt API non supportata da questo browser.');
  }

  return self.LanguageModel.create({
    ...PROMPT_OPTIONS,
    initialPrompts: [{
      role: 'system',
      content: 'Sei un assistente utile e preciso. Rispondi nella stessa lingua dell’utente. Usa un linguaggio chiaro e semplice. Se non conosci una risposta, dichiaralo apertamente.'
    }],
    monitor(monitor) {
      monitor.addEventListener('downloadprogress', event => onProgress(event.loaded));
    }
  });
}

export async function sendPrompt(session, prompt) {
  if (!session) throw new Error('Prima prepara il modello.');
  if (!prompt?.trim()) throw new Error('Inserisci un prompt.');
  return session.prompt(prompt.trim());
}
