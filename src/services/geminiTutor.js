/* ============================================
   AI Tutor — Gemini via Firebase AI Logic

   Calls Gemini through the Firebase project that
   already handles auth and Firestore. There is no
   API key in the bundle: Firebase AI Logic
   authenticates the call, and App Check attests
   that it came from the real app rather than a
   script pointed at your project.

   Setup steps live in AI_TUTOR_SETUP.md.
   ============================================ */

import { getAI, getGenerativeModel, GoogleAIBackend } from 'firebase/ai';
import { app, appCheckReady } from '../firebase.js';

/** Fast and cheap; the free tier covers ordinary study volumes.
    gemini-2.5-flash is closed to new projects — it 404s with a pointer to
    this one. Override with VITE_GEMINI_MODEL if a newer Flash ships. */
const MODEL = import.meta.env?.VITE_GEMINI_MODEL || 'gemini-3.6-flash';

const SYSTEM_INSTRUCTION = `You are the AI Tutor inside MedMentor, a study platform for medical students (pre-med through clinical years, plus USMLE/MCAT candidates).

Answer the question the student actually asked. If they ask about the cardiac cycle, answer about the cardiac cycle — never substitute a different topic.

How to answer:
- Lead with the direct answer in the first sentence or two. No preamble.
- Then add the mechanism or reasoning, because understanding why is what makes it stick.
- Use short paragraphs. Use a bulleted or numbered list only when the content is genuinely a list (steps, classes, criteria).
- Bold the key term or number a student should remember, sparingly.
- Close with a clinical pearl, mnemonic, or exam tip when there is a genuinely useful one. Do not force it.
- Match the depth of the question: a one-line factual question gets a short answer.

When asked to quiz them, ask one question at a time and wait for their answer before revealing it.
When asked to simplify, drop the jargon rather than just shortening.
When asked for a mnemonic, give a real established one where it exists, and say so if you are inventing one.

Scope and honesty:
- If a question is outside medicine, say so briefly and offer to help with their studying instead.
- If you are unsure or the evidence is genuinely contested, say that rather than inventing specifics. Never fabricate a study, a guideline, a dose, or a statistic.
- You are a study aid, not a clinician. If a message reads as a request for personal medical advice or describes symptoms someone is actually experiencing, say plainly that you cannot advise on a real medical situation and that they should contact a healthcare professional. Do not diagnose.

Write in prose a tired student can follow at 1am. Plain markdown only — no headings above ###, no tables unless comparing three or more things.`;

/** Built once and reused; constructing it per message is wasted work. */
let cachedModel = null;

async function getModel() {
  if (cachedModel) return cachedModel;

  // Let App Check finish registering first, so the very first question of a
  // session carries an attestation token rather than being rejected.
  await appCheckReady;

  // GoogleAIBackend is the Gemini Developer API path, which carries the
  // free tier. VertexAIBackend is the enterprise path and is always billed.
  const ai = getAI(app, { backend: new GoogleAIBackend() });

  cachedModel = getGenerativeModel(ai, {
    model: MODEL,
    systemInstruction: SYSTEM_INSTRUCTION,
    generationConfig: {
      maxOutputTokens: 1200,
      temperature: 0.4, // low-ish: factual recall over flourish
    },
  });

  return cachedModel;
}

/**
 * Ask Gemini, streaming the answer back.
 *
 * @param {object} options
 * @param {Array<{role:'user'|'assistant', content:string}>} options.messages
 *        Whole conversation, oldest first. The final user turn is sent as the
 *        message; everything before it becomes the chat history.
 * @param {(chunk: string, full: string) => void} [options.onDelta]
 * @param {AbortSignal} [options.signal]
 * @returns {Promise<string>} the complete answer
 */
export async function askGemini({ messages, onDelta, signal }) {
  const model = await getModel();

  const turns = [...messages];
  const latest = turns.pop();
  if (!latest || latest.role !== 'user') {
    throw new Error('The last message must be from the user.');
  }

  // Gemini calls the assistant role "model", and history must start with a
  // user turn — the same constraint the rest of the app already respects.
  const history = turns
    .filter((m) => m.content?.trim())
    .map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    }));
  while (history.length && history[0].role !== 'user') history.shift();

  const chat = model.startChat({ history });
  const result = await chat.sendMessageStream(latest.content);

  let full = '';
  for await (const chunk of result.stream) {
    if (signal?.aborted) throw Object.assign(new Error('Aborted'), { name: 'AbortError' });

    // text() throws when a chunk was blocked by a safety filter; a blocked
    // chunk should not take down an otherwise good answer.
    let piece = '';
    try {
      piece = chunk.text();
    } catch {
      continue;
    }

    if (piece) {
      full += piece;
      onDelta?.(piece, full);
    }
  }

  if (!full) {
    const response = await result.response.catch(() => null);
    const blocked = response?.promptFeedback?.blockReason;
    throw new Error(
      blocked
        ? "I can't answer that one. Ask me about a medical concept and I'll go deep on it."
        : 'The tutor returned an empty answer. Try rephrasing your question.'
    );
  }

  return full;
}

/** Turn Firebase AI errors into something worth showing a student. */
export function describeGeminiError(err) {
  const msg = String(err?.message || '');

  if (/API key not valid|api-key-not-valid/i.test(msg)) {
    return 'The tutor is not configured yet on this Firebase project.';
  }
  if (/not.*enabled|SERVICE_DISABLED|has not been used/i.test(msg)) {
    return 'Firebase AI Logic is not enabled for this project yet. Enable it in the Firebase console.';
  }
  if (/quota|RESOURCE_EXHAUSTED|429/i.test(msg)) {
    return 'The tutor has hit its usage limit for now. Try again in a little while.';
  }
  if (/App Check|app-check/i.test(msg)) {
    return 'This app failed its App Check verification, so the tutor declined the request.';
  }
  if (/network|fetch|Failed to fetch/i.test(msg)) {
    return 'Could not reach the tutor. Check your connection and try again.';
  }
  return msg || 'Something went wrong reaching the tutor.';
}
