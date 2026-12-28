
import { renderStatus } from './status.js';

export function renderPlayground() {
  return `
    <main class="app-container">

      <header class="app-header">
        <div class="brand">
          <div class="brand-icon">AI</div>
          <div>
            <h1>Local AI Playground</h1>
            <p>Artificial Intelligence, directly in your browser.</p>
          </div>
        </div>

        <div class="version-label">EXPERIMENTAL LAB</div>
      </header>

      <section class="welcome-section">
        <span class="eyebrow">CHROME BUILT-IN AI</span>
        <h2>Explore AI without API keys.</h2>
        <p>
          Un piccolo laboratorio per sperimentare modelli di
          intelligenza artificiale direttamente nel browser.
        </p>
      </section>

      <section class="status-section">
        <div class="section-heading">
          <div>
            <h3>Browser capabilities</h3>
            <p>Stato dell'ambiente di esecuzione</p>
          </div>
          <span class="status-badge">CHECKING APIs</span>
        </div>

        ${renderStatus()}
      </section>

      <section class="modules-section">
        <div class="section-heading">
          <div>
            <h3>AI Playground</h3>
            <p>Gli strumenti che realizzeremo durante il laboratorio</p>
          </div>
        </div>

        <div class="module-grid">

          <article class="module-card">
            <div class="module-icon">Aa</div>
            <h4>Text Summarizer</h4>
            <p>Trasforma testi lunghi in riassunti più brevi.</p>
            <span class="module-tag">SUMMARIZER API</span>
          </article>

          <article class="module-card">
            <div class="module-icon">文</div>
            <h4>Language Tools</h4>
            <p>Rileva la lingua e sperimenta la traduzione.</p>
            <span class="module-tag">LANGUAGE APIs</span>
          </article>

          <article class="module-card">
            <div class="module-icon">✦</div>
            <h4>Prompt Playground</h4>
            <p>Interagisci direttamente con il modello AI.</p>
            <span class="module-tag">PROMPT API</span>
          </article>

        </div>
      </section>

      <section class="summarizer-section">

        <div class="section-heading">
          <div>
            <h3>Try it yourself</h3>
            <p>Il nostro primo esperimento con Gemini Nano</p>
          </div>

          <span class="status-badge">SUMMARIZER LAB</span>
        </div>

        <div class="summarizer-panel">

          <div class="summarizer-toolbar">
            <div>
              <h4>Text Summarizer</h4>
              <p>
                Inserisci un testo, configura le opzioni e genera
                un riassunto.
              </p>
            </div>

            <span id="summarizer-state" class="api-status pending">
              Checking...
            </span>
          </div>

          <label for="source-text">Source text</label>

          <textarea
            id="source-text"
            rows="8"
            placeholder="Inserisci o incolla il testo da riassumere..."
          >L'intelligenza artificiale sta trasformando il modo in cui utilizziamo le applicazioni informatiche. Negli ultimi anni, i browser web hanno iniziato a integrare funzionalità basate su modelli linguistici, consentendo agli sviluppatori di realizzare strumenti intelligenti direttamente nelle pagine web. Chrome Built-in AI mette a disposizione diverse API JavaScript per riassumere testi, rilevare lingue, tradurre contenuti e interagire con modelli locali. Questa tecnologia può ridurre la dipendenza dai servizi esterni e offrire nuove opportunità per la privacy, ma richiede dispositivi compatibili e il download iniziale dei modelli.</textarea>

          <div class="summarizer-options">

            <h3>Summary settings</h3>

            <div class="options-grid">

              <div class="form-group">
                <label for="summary-language">Output language</label>

                <select id="summary-language">
                  <option value="en">English</option>
                  <option value="it" selected>Italiano (sperimentale)</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                  <option value="ja">Japanese</option>
                </select>
              </div>

              <div class="form-group">
                <label for="summary-length">Summary length</label>

                <select id="summary-length">
                  <option value="short">Short</option>
                  <option value="medium" selected>Medium</option>
                  <option value="long">Long</option>
                </select>
              </div>

              <div class="form-group">
                <label for="summary-format">Output format</label>

                <select id="summary-format">
                  <option value="plain-text" selected>Plain text</option>
                  <option value="markdown">Markdown</option>
                </select>
              </div>

              <div class="form-group">
                <label for="summary-type">Summary type</label>

                <select id="summary-type">
                  <option value="tldr" selected>Quick summary</option>
                  <option value="key-points">Key points</option>
                  <option value="teaser">Teaser</option>
                  <option value="headline">Headline</option>
                </select>
              </div>

            </div>
          </div>

          <div class="summarizer-actions">

            <button id="prepare-model" type="button" disabled>
              Prepare AI model
            </button>

            <button id="generate-summary" type="button" disabled>
              Generate summary
            </button>

          </div>

          <div id="download-container" hidden>

            <div class="progress-label">
              <span>Downloading AI model...</span>
              <span id="download-percentage">0%</span>
            </div>

            <progress
              id="download-progress"
              max="1"
              value="0"
            ></progress>

          </div>

          <div
            id="summarizer-message"
            class="message-area"
            role="status"
            aria-live="polite"
          >
            Checking model availability...
          </div>

          <div id="summary-container" hidden>

            <div class="summary-heading">
              <h4>Generated summary</h4>
              <span class="module-tag">AI GENERATED</span>
            </div>

            <div
              id="summary-result"
              class="summary-result"
            ></div>

            <button
              id="copy-summary"
              type="button"
              class="secondary-button"
            >
              Copy summary
            </button>

          </div>

        </div>
      </section>

      <div id="language-detector-root"></div>

      <div id="translator-root"></div>

      <div id="prompt-root"></div>

      <footer>
        <p>Local AI Playground · An educational experiment</p>
        <p>Powered by Chrome Built-in AI</p>
      </footer>

    </main>
  `;
}
