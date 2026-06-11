const App = (() => {
  let cards = [];
  let cartasVolteadas = [];
  let isProcessing = false;
  let explanationOpen = false;
  let pendingLevelComplete = false;

  function animateStat(elementId, animationClass) {
    const el = document.getElementById(elementId);
    if (!el) return;
    el.classList.remove(animationClass);
    void el.offsetWidth;
    el.classList.add(animationClass);
    el.addEventListener('animationend', () => {
      el.classList.remove(animationClass);
    }, { once: true });
  }

  const elements = {
    cashbackValue: null,
    montoValue: null,
    matchesValue: null,
    btnRestart: null,
    btnStart: null,
    btnRetry: null,
    btnPlayAgain: null,
    btnCloseExplanation: null
  };

  function init() {
    Board.init();
    bindElements();
    bindEvents();
    showStartScreen();
    registerServiceWorker();
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/service-worker.js')
        .then(reg => console.log('SW registered:', reg.scope))
        .catch(err => console.log('SW registration failed:', err));
    }
  }

  function bindElements() {
    elements.cashbackValue = document.getElementById('cashbackValue');
    elements.montoValue = document.getElementById('montoValue');
    elements.matchesValue = document.getElementById('matchesValue');
    elements.btnRestart = document.getElementById('btnRestart');
    elements.btnStart = document.getElementById('btnStart');
    elements.btnRetry = document.getElementById('btnRetry');
    elements.btnPlayAgain = document.getElementById('btnPlayAgain');
    elements.btnCloseExplanation = document.getElementById('btnCloseExplanation');
  }

  function bindEvents() {
    elements.btnStart.addEventListener('click', startGame);
    elements.btnRestart.addEventListener('click', restartGame);
    elements.btnRetry.addEventListener('click', restartGame);
    elements.btnPlayAgain.addEventListener('click', restartGame);
    elements.btnCloseExplanation.addEventListener('click', closeExplanation);
  }

  function generateCardNumber() {
    const segments = [];
    for (let i = 0; i < 4; i++) {
      segments.push(String(Math.floor(Math.random() * 10000)).padStart(4, '0'));
    }
    return segments.join(' ');
  }

  function setExpiryDate() {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = String(now.getFullYear()).slice(-2);
    const expiryEl = document.getElementById('cardExpiry');
    if (expiryEl) {
      expiryEl.textContent = `${month}/${year}`;
    }
  }

  function initCreditCard() {
    const cardNumberEl = document.getElementById('cardNumber');
    if (cardNumberEl) {
      cardNumberEl.textContent = generateCardNumber();
    }
    setExpiryDate();
  }

  function showStartScreen() {
    initCreditCard();
    Animations.showModal('startModal');
  }

  function startGame() {
    Animations.hideModal('startModal');
    initLevel();
  }

  function initLevel() {
    GameState.reset();
    cards = Cards.generatePairs(1);
    cartasVolteadas = [];
    isProcessing = false;
    explanationOpen = false;
    pendingLevelComplete = false;

    updateStats();
    Board.render(cards, onCardClick, 4);

    setTimeout(() => {
      Board.showAllCards();
      setTimeout(() => {
        Board.hideAllCards();
        GameState.set({ juegoActivo: true });
      }, 1500);
    }, 500);
  }

  function onCardClick(index) {
    if (isProcessing) return;
    if (explanationOpen) return;
    if (!GameState.get().juegoActivo) return;

    const state = GameState.get();
    const cardId = cards[index].id;
    if (state.cartasEmparejadas.includes(cardId)) return;
    if (cartasVolteadas.some(c => c.index === index)) return;

    Sounds.flip();
    Board.flipCard(index);
    cartasVolteadas.push({ index, card: cards[index] });

    if (cartasVolteadas.length === 2) {
      isProcessing = true;
      processMatch();
    }
  }

  function processMatch() {
    const [first, second] = cartasVolteadas;
    const isMatch = first.card.type === second.card.type && first.card.id !== second.card.id;

    setTimeout(() => {
      if (isMatch) {
        handleMatch(first, second);
      } else {
        handleNoMatch(first, second);
      }
    }, 800);
  }

  function handleMatch(first, second) {
    const state = GameState.get();
    const result = Rules.getMatchExplanation(first.card.type, second.card.type);

    GameState.addMatchedCard(first.card.id);
    GameState.addMatchedCard(second.card.id);
    GameState.addMatch();

    const cashbackAmount = Math.random() > 0.5 ? 30 : 25;
    GameState.addCashback(cashbackAmount);

    Board.markAsMatched(first.index);
    Board.markAsMatched(second.index);

    Sounds.matchSuccess();

    const cardEl = Board.getCardElement(first.index);
    if (cardEl) {
      const rect = cardEl.getBoundingClientRect();
      Animations.showScorePopup(
        rect.left + rect.width / 2,
        rect.top,
        `+$${cashbackAmount}`,
        'positive'
      );
    }

    showExplanation(result);

    cartasVolteadas = [];
    isProcessing = false;

    updateStats();
    GameState.save();

    animateStat('cashbackValue', 'animate-cashback-pulse');

    const matchesStar = document.getElementById('matchesStar');
    if (matchesStar) {
      matchesStar.classList.add('visible');
      setTimeout(() => matchesStar.classList.remove('visible'), 1000);
    }
    animateStat('matchesNumber', 'animate-match-star-pulse');

    if (GameState.isLevelComplete()) {
      pendingLevelComplete = true;
    }
  }

  function handleNoMatch(first, second) {
    Sounds.matchError();

    const discount = Math.random() > 0.5 ? 200 : 175;
    GameState.reduceMonto(discount);

    Board.markAsError(first.index);
    Board.markAsError(second.index);

    const cardEl = Board.getCardElement(first.index);
    if (cardEl) {
      const rect = cardEl.getBoundingClientRect();
      Animations.showScorePopup(
        rect.left + rect.width / 2,
        rect.top,
        `-$${discount}`,
        'negative'
      );
    }

    animateStat('montoValue', 'animate-monto-flash');

    setTimeout(() => {
      Board.unflipCard(first.index);
      Board.unflipCard(second.index);

      cartasVolteadas = [];
      isProcessing = false;

      updateStats();

      if (GameState.isGameOver()) {
        gameOver();
      }
    }, 300);
  }

  function showExplanation(result) {
    explanationOpen = true;
    Board.disableAllCards();

    const icon = document.getElementById('explanationIcon');
    const title = document.getElementById('explanationTitle');
    const definition = document.getElementById('explanationDefinition');

    title.textContent = result.title || 'Concepto';
    definition.textContent = result.definition;

    const useEl = icon.querySelector('use');
    useEl.setAttribute('href', '#' + (result.icon || 'icon-card'));

    Sounds.matchSuccess();
    Animations.showModal('explanationModal');
  }

  function closeExplanation() {
    explanationOpen = false;
    Animations.hideModal('explanationModal');
    Board.enableAllCards();

    if (pendingLevelComplete) {
      pendingLevelComplete = false;
      levelComplete();
    }
  }

  function gameOver() {
    GameState.set({ juegoActivo: false });
    Board.disableAllCards();

    Sounds.gameOver();

    const state = GameState.get();
    document.getElementById('finalCashback').textContent = Rules.formatCurrency(state.cashback);
    document.getElementById('finalMatches').textContent = state.matches;

    setTimeout(() => {
      Animations.showModal('gameOverModal');
    }, 500);
  }

  function levelComplete() {
    GameState.set({ juegoActivo: false });
    Board.disableAllCards();

    Sounds.levelUp();

    const state = GameState.get();
    document.getElementById('winCashback').textContent = Rules.formatCurrency(state.cashback);
    document.getElementById('winMonto').textContent = Rules.formatCurrency(state.monto);

    setTimeout(() => {
      Animations.showModal('levelCompleteModal');
    }, 500);
  }

  function restartGame() {
    Animations.hideAllModals();
    initLevel();
  }

  function updateStats() {
    const state = GameState.get();
    elements.cashbackValue.textContent = Rules.formatCurrency(state.cashback);
    elements.montoValue.textContent = Rules.formatCurrency(state.monto);
    const matchesNumber = document.getElementById('matchesNumber');
    if (matchesNumber) {
      matchesNumber.textContent = state.matches;
    }
  }

  return {
    init
  };
})();

document.addEventListener('DOMContentLoaded', App.init);
