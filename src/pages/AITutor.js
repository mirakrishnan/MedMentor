import { createAppShell } from '../components/layout/AppShell.js';
import '../styles/ai-tutor.css';

import { askTutor, isUsingFallback, fallbackReason } from '../services/tutor.js';
import { renderMarkdown } from '../components/ai/ChatBubble.js';

export default {
  render(params) {
    const aiTutorHTML = `
      <div class="ai-tutor-container">
        <aside class="chat-sidebar">
          <div class="sidebar-header">
            <button class="btn btn-primary w-full" id="btn-new-chat">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
              New Chat
            </button>
          </div>
          <div class="chat-history">
            <div class="history-label">Recent</div>
            <div class="history-item active">Heart Anatomy Basics</div>
            <div class="history-item">Renal System Quiz</div>
            <div class="history-item">Pharmacokinetics Overview</div>
          </div>
        </aside>

        <main class="chat-main">
          <div class="chat-header">
            <h2>MedMentor AI Tutor</h2>
          </div>
          
          <div class="chat-messages" id="chat-messages">
            <div class="message ai">
              <div class="message-avatar">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20"></path><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
              </div>
              <div class="message-bubble">
                <p>Hello! I'm your MedMentor AI Tutor. How can I help you study today?</p>
              </div>
            </div>
          </div>

          <div class="chat-input-area">
            <div class="suggestion-chips">
              <button class="chip">Explain a concept</button>
              <button class="chip">Quiz me</button>
              <button class="chip">Create mnemonic</button>
              <button class="chip">Simplify this</button>
              <button class="chip">Study plan</button>
            </div>
            
            <form class="input-form" id="chat-form">
              <input type="text" id="chat-input" placeholder="Ask anything about medical science..." autocomplete="off">
              <button type="submit" class="btn-send" id="btn-send">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
              </button>
            </form>
          </div>
        </main>
      </div>
    `;

    return createAppShell(aiTutorHTML, 'ai-tutor');
  },

  mount(container, params) {
    this.container = container;
    // Conversation sent to the model each turn — the API is stateless, so
    // this is what gives the tutor memory of the exchange.
    this.history = [];
    this.pending = null;
    this._noticeShown = false;
    this.chatMessages = container.querySelector('#chat-messages');
    this.chatForm = container.querySelector('#chat-form');
    this.chatInput = container.querySelector('#chat-input');
    this.suggestionChips = container.querySelectorAll('.chip');
    this.btnNewChat = container.querySelector('#btn-new-chat');

    this.handleFormSubmit = this.handleFormSubmit.bind(this);
    this.chatForm.addEventListener('submit', this.handleFormSubmit);
    
    this.suggestionChips.forEach(chip => {
      chip.addEventListener('click', (e) => {
        this.chatInput.value = e.target.textContent + ': ';
        this.chatInput.focus();
      });
    });

    this.btnNewChat.addEventListener('click', () => {
      this.pending?.abort();
      this.pending = null;
      this.history = [];
      this._noticeShown = false;
      this.setBusy(false);
      this.chatMessages.innerHTML = `
        <div class="message ai">
          <div class="message-avatar">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20"></path><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
          </div>
          <div class="message-bubble">
            <p>New session started! What shall we cover?</p>
          </div>
        </div>
      `;
    });
  },

  async handleFormSubmit(e) {
    e.preventDefault();
    const text = this.chatInput.value.trim();
    if (!text) return;
    if (this.pending) return;   // one question in flight at a time

    this.addUserMessage(text);
    this.history.push({ role: 'user', content: text });
    this.chatInput.value = '';
    this.setBusy(true);
    this.showTypingIndicator();

    let bubble = null;
    this.pending = new AbortController();

    try {
      const { text: answer, source } = await askTutor({
        messages: this.history,
        signal: this.pending.signal,
        onDelta: (_chunk, full) => {
          // Swap the typing dots for a real bubble on the first token.
          if (!bubble) {
            this.removeTypingIndicator();
            bubble = this.addAIMessage('');
          }
          bubble.innerHTML = renderMarkdown(full);
          this.scrollToBottom();
        },
      });

      this.removeTypingIndicator();
      if (!bubble) bubble = this.addAIMessage('');
      bubble.innerHTML = renderMarkdown(answer);

      this.history.push({ role: 'assistant', content: answer });
      if (source === 'offline') this.showFallbackNotice();
    } catch (err) {
      this.removeTypingIndicator();
      if (err?.name !== 'AbortError') {
        // Rate limits and expired sessions already read as sentences; only
        // wrap the vaguer failures.
        const msg =
          err?.status === 429 || err?.status === 401
            ? err.message
            : `I could not answer that just now. ${err?.message || 'Please try again.'}`;
        this.addAIMessage(msg);
      }
    } finally {
      this.pending = null;
      this.setBusy(false);
      this.scrollToBottom();
    }
  },

  /** Disable the composer while a reply is streaming. */
  setBusy(busy) {
    if (this.chatInput) this.chatInput.disabled = busy;
    const send = this.container?.querySelector('.chat-send-btn, [type="submit"]');
    if (send) send.disabled = busy;
    if (!busy) this.chatInput?.focus();
  },

  /** Shown once when the live model is unreachable. */
  showFallbackNotice() {
    if (this._noticeShown) return;
    this._noticeShown = true;
    const note = document.createElement('p');
    note.className = 'chat-fallback-notice';
    note.textContent = `Offline study notes — the live tutor is unavailable (${fallbackReason()}).`;
    this.chatMessages.appendChild(note);
    this.scrollToBottom();
  },

  addUserMessage(text) {
    const html = `
      <div class="message user">
        <div class="message-bubble">
          <p>${this.escapeHtml(text)}</p>
        </div>
      </div>
    `;
    this.chatMessages.insertAdjacentHTML('beforeend', html);
    this.scrollToBottom();
  },

  addAIMessage(text) {
    const html = `
      <div class="message ai">
        <div class="message-avatar">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20"></path><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
        </div>
        <div class="message-bubble">
          ${renderMarkdown(text)}
        </div>
      </div>
    `;
    this.chatMessages.insertAdjacentHTML('beforeend', html);
    this.scrollToBottom();
    return this.chatMessages.lastElementChild.querySelector('.message-bubble');
  },

  showTypingIndicator() {
    const html = `
      <div class="message ai typing-indicator-msg" id="typing-indicator">
        <div class="message-avatar">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20"></path><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
        </div>
        <div class="message-bubble typing">
          <div class="dot"></div>
          <div class="dot"></div>
          <div class="dot"></div>
        </div>
      </div>
    `;
    this.chatMessages.insertAdjacentHTML('beforeend', html);
    this.scrollToBottom();
  },

  removeTypingIndicator() {
    const el = this.container.querySelector('#typing-indicator');
    if (el) el.remove();
  },

  scrollToBottom() {
    this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
  },

  getMockResponse(query) {
    // Topic-matched offline responses. Swap getTutorResponse for a real
    // model call to go live — the call site does not change.
    return getTutorResponse(query);
  },

  escapeHtml(unsafe) {
    return unsafe
         .replace(/&/g, "&amp;")
         .replace(/</g, "&lt;")
         .replace(/>/g, "&gt;")
         .replace(/"/g, "&quot;")
         .replace(/'/g, "&#039;");
  },

  unmount() {
    this.pending?.abort();
    this.pending = null;
    if (this.chatForm) {
      this.chatForm.removeEventListener('submit', this.handleFormSubmit);
    }
  }
};
