/* ============================================
   ChatInput — auto-growing composer
   ============================================ */

import { icon } from '../../utils/dom.js';
import { escapeHtml } from '../ui/helpers.js';

/**
 * @param {object} options
 * @param {string} [options.placeholder]
 * @param {string} [options.id='chat-input']
 * @returns {string} HTML
 */
export function ChatInput({
  placeholder = 'Ask anything about medical science…',
  id = 'chat-input',
} = {}) {
  return `
    <form class="chat-input" data-chat-form>
      <label class="sr-only" for="${escapeHtml(id)}">Message the AI Tutor</label>
      <textarea id="${escapeHtml(id)}"
                class="chat-input__field"
                rows="1"
                placeholder="${escapeHtml(placeholder)}"
                data-chat-field></textarea>
      <button type="submit"
              class="chat-input__send"
              aria-label="Send message"
              disabled
              data-chat-send>${icon('send', 18)}</button>
    </form>
  `;
}

/**
 * Wire up the composer: auto-resize, Enter to send (Shift+Enter for a newline),
 * and disable the send button while empty.
 *
 * @param {HTMLElement} root
 * @param {(text: string) => void} onSubmit
 * @returns {() => void} cleanup
 */
export function mountChatInput(root, onSubmit) {
  const form = root?.querySelector('[data-chat-form]');
  const field = root?.querySelector('[data-chat-field]');
  const send = root?.querySelector('[data-chat-send]');
  if (!form || !field) return () => {};

  const MAX_HEIGHT = 160;

  const resize = () => {
    field.style.height = 'auto';
    field.style.height = `${Math.min(field.scrollHeight, MAX_HEIGHT)}px`;
  };

  const sync = () => {
    if (send) send.disabled = !field.value.trim();
    resize();
  };

  const submit = () => {
    const text = field.value.trim();
    if (!text) return;
    field.value = '';
    sync();
    onSubmit?.(text);
  };

  const onSubmitEvent = (e) => {
    e.preventDefault();
    submit();
  };

  const onKeydown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  form.addEventListener('submit', onSubmitEvent);
  field.addEventListener('input', sync);
  field.addEventListener('keydown', onKeydown);
  sync();

  return () => {
    form.removeEventListener('submit', onSubmitEvent);
    field.removeEventListener('input', sync);
    field.removeEventListener('keydown', onKeydown);
  };
}

export default ChatInput;
