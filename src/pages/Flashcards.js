import { createAppShell } from '../components/layout/AppShell.js';
import { flashcardDecks } from '../data/flashcards.js';
import '../styles/flashcards.css';

import { recordFlashcardReview } from '../utils/progress.js';
import { calculateNextReview } from '../utils/spaced-repetition.js';
import { learningStore } from '../store.js';

export default {
  render(params) {
    const flashcardsHTML = `
      <div class="flashcards-container">
        <header class="flashcards-header">
          <h1>Flashcards</h1>
          <p class="subtitle">Master medical concepts with spaced repetition.</p>
        </header>

        <div id="deck-browser" class="deck-browser view-active">
          <div class="filter-tabs">
            <button class="tab-btn active" data-filter="all">All Decks</button>
            <button class="tab-btn" data-filter="due">Due for Review</button>
          </div>
          
          <div class="deck-grid" id="deck-grid">
            ${this.renderDecks(flashcardDecks)}
          </div>
        </div>

        <div id="study-mode" class="study-mode">
          <div class="study-header">
            <button id="btn-back-decks" class="btn btn-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
            </button>
            <h2 id="study-deck-title">Deck Title</h2>
            <div class="study-progress-text">Card <span id="current-card-num">1</span> of <span id="total-card-num">10</span></div>
          </div>
          
          <div class="card-scene">
            <div id="flashcard" class="flashcard">
              <div class="card-face card-front">
                <div class="card-content">
                  <h3 class="card-question" id="card-front-text">Question</h3>
                </div>
                <div class="card-hint">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path><polyline points="10 17 15 12 10 7"></polyline><line x1="15" y1="12" x2="3" y2="12"></line></svg>
                  Tap to reveal
                </div>
              </div>
              <div class="card-face card-back">
                <div class="card-content">
                  <div class="card-question small" id="card-front-text-repeat">Question</div>
                  <div class="divider"></div>
                  <div class="card-answer" id="card-back-text">Answer</div>
                </div>
              </div>
            </div>
          </div>

          <div id="rating-buttons" class="rating-buttons hidden">
            <button class="rating-btn btn-again" data-rating="again">Again <span class="interval">1m</span></button>
            <button class="rating-btn btn-hard" data-rating="hard">Hard <span class="interval">10m</span></button>
            <button class="rating-btn btn-good" data-rating="good">Good <span class="interval">1d</span></button>
            <button class="rating-btn btn-easy" data-rating="easy">Easy <span class="interval">4d</span></button>
          </div>
        </div>

        <div id="study-summary" class="study-summary">
          <div class="summary-card">
            <div class="icon-success">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
            </div>
            <h2>Well done!</h2>
            <p>You have reviewed all due cards in this deck.</p>
            <div class="stats">
              <div class="stat">
                <div class="stat-value" id="summary-cards">12</div>
                <div class="stat-label">Cards Reviewed</div>
              </div>
              <div class="stat">
                <div class="stat-value text-accent">+150</div>
                <div class="stat-label">XP Earned</div>
              </div>
            </div>
            <button id="btn-summary-done" class="btn btn-primary w-full">Back to Decks</button>
          </div>
        </div>
      </div>
    `;

    return createAppShell(flashcardsHTML, 'flashcards');
  },

  renderDecks(decks) {
    return decks.map(deck => `
      <div class="deck-card" data-id="${deck.id}">
        <div class="deck-accent" style="background-color: var(--color-primary)"></div>
        <div class="deck-header">
          <h3 class="deck-title">${deck.title}</h3>
          ${deck.dueCount > 0 ? `<span class="badge badge-due">${deck.dueCount} Due</span>` : ''}
        </div>
        <p class="deck-desc">${deck.description}</p>
        <div class="deck-stats">
          <span class="stat">${deck.cardCount} Cards</span>
        </div>
        <div class="deck-progress">
          <div class="progress-bar">
            <div class="progress-fill" style="width: ${(deck.masteredCount / deck.cardCount) * 100}%"></div>
          </div>
          <span class="progress-text">${deck.masteredCount}/${deck.cardCount} Mastered</span>
        </div>
        <button class="btn btn-primary w-full btn-study" data-id="${deck.id}">Study Now</button>
      </div>
    `).join('');
  },

  mount(container, params) {
    this.container = container;
    this.state = {
      decks: flashcardDecks,
      currentDeck: null,
      currentCards: [],
      cardIndex: 0,
      isFlipped: false
    };

    // DOM Elements
    this.deckBrowser = container.querySelector('#deck-browser');
    this.studyMode = container.querySelector('#study-mode');
    this.studySummary = container.querySelector('#study-summary');
    this.flashcard = container.querySelector('#flashcard');
    this.ratingButtons = container.querySelector('#rating-buttons');
    this.deckGrid = container.querySelector('#deck-grid');

    // Event Listeners
    this.handleDeckClick = this.handleDeckClick.bind(this);
    this.handleCardFlip = this.handleCardFlip.bind(this);
    
    this.deckGrid.addEventListener('click', this.handleDeckClick);
    this.flashcard.addEventListener('click', this.handleCardFlip);
    
    container.querySelector('#btn-back-decks').addEventListener('click', () => this.showView('browser'));
    container.querySelector('#btn-summary-done').addEventListener('click', () => this.showView('browser'));
    
    container.querySelectorAll('.rating-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.handleRating(e.target.closest('.rating-btn').dataset.rating);
      });
    });

    container.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        container.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        this.filterDecks(e.target.dataset.filter);
      });
    });
  },

  handleDeckClick(e) {
    const studyBtn = e.target.closest('.btn-study');
    if (studyBtn) {
      const deckId = studyBtn.dataset.id;
      this.startStudy(deckId);
    }
  },

  filterDecks(filter) {
    let filteredDecks = this.state.decks;
    if (filter === 'due') {
      filteredDecks = this.state.decks.filter(d => d.dueCount > 0);
    }
    this.deckGrid.innerHTML = this.renderDecks(filteredDecks);
  },

  startStudy(deckId) {
    const deck = this.state.decks.find(d => d.id === deckId);
    if (!deck) return;

    this.state.currentDeck = deck;
    this.state.currentCards = [...deck.cards];
    this.state.cardIndex = 0;
    this.state.isFlipped = false;

    this.container.querySelector('#study-deck-title').textContent = deck.title;
    this.container.querySelector('#total-card-num').textContent = this.state.currentCards.length;

    this.showCard();
    this.showView('study');
  },

  showCard() {
    if (this.state.cardIndex >= this.state.currentCards.length) {
      this.showSummary();
      return;
    }

    const card = this.state.currentCards[this.state.cardIndex];
    this.container.querySelector('#current-card-num').textContent = this.state.cardIndex + 1;
    this.container.querySelector('#card-front-text').textContent = card.front;
    this.container.querySelector('#card-front-text-repeat').textContent = card.front;
    this.container.querySelector('#card-back-text').textContent = card.back;
    
    this.state.isFlipped = false;
    this.flashcard.classList.remove('flipped');
    this.ratingButtons.classList.add('hidden');
  },

  handleCardFlip() {
    if (this.state.isFlipped) return; // Don't flip back
    this.state.isFlipped = true;
    this.flashcard.classList.add('flipped');
    setTimeout(() => {
      this.ratingButtons.classList.remove('hidden');
    }, 600); // Wait for flip animation
  },

  handleRating(rating) {
    const card = this.state.currentCards?.[this.state.cardIndex];

    if (card) {
      // Map the four buttons onto the 0-3 quality scale SM-2 expects.
      const quality = { again: 0, hard: 1, good: 2, easy: 3 }[rating] ?? 2;

      // Schedule the card, and remember it so the deck reflects the review
      // on the next visit rather than resetting every session.
      const next = calculateNextReview(card, quality);
      Object.assign(card, next);

      const progress = { ...(learningStore.get('flashcardProgress') || {}) };
      progress[card.id] = {
        interval: next.interval,
        easeFactor: next.easeFactor,
        repetitions: next.repetitions,
        nextReview: next.nextReview,
      };
      learningStore.set({ flashcardProgress: progress });

      // XP and review counts. Grades are the SM-2 0-5 scale here.
      recordFlashcardReview({ cardId: card.id, grade: quality >= 3 ? 5 : 3 });
    }

    this.state.cardIndex++;
    
    // Animate out
    this.flashcard.style.transform = 'translateX(-100vw) rotateY(180deg)';
    this.flashcard.style.opacity = '0';
    
    setTimeout(() => {
      this.flashcard.style.transition = 'none';
      this.flashcard.style.transform = 'translateX(100vw)';
      
      this.showCard();
      
      setTimeout(() => {
        this.flashcard.style.transition = 'transform 0.6s ease, opacity 0.3s ease';
        this.flashcard.style.transform = '';
        this.flashcard.style.opacity = '1';
      }, 50);
    }, 300);
  },

  showSummary() {
    this.container.querySelector('#summary-cards').textContent = this.state.currentCards.length;
    this.showView('summary');
  },

  showView(viewName) {
    this.deckBrowser.style.display = viewName === 'browser' ? 'block' : 'none';
    this.studyMode.style.display = viewName === 'study' ? 'flex' : 'none';
    this.studySummary.style.display = viewName === 'summary' ? 'flex' : 'none';
  },

  unmount() {
    this.deckGrid.removeEventListener('click', this.handleDeckClick);
    this.flashcard.removeEventListener('click', this.handleCardFlip);
  }
};
