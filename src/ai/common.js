export function isApiAvailable(name) {
  return typeof self[name] !== 'undefined';
}

export function destroyInstance(instance) {
  if (instance && typeof instance.destroy === 'function') {
    try {
      instance.destroy();
    } catch (error) {
      console.warn('Errore durante il rilascio della sessione:', error);
    }
  }
}

export function attachPageCleanup(getInstances) {
  window.addEventListener('pagehide', () => {
    for (const instance of getInstances()) {
      destroyInstance(instance);
    }
  }, { once: true });
}

export function formatError(error) {
  if (!error) return 'Si è verificato un errore sconosciuto.';
  return error.message || String(error);
}
