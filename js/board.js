const Board = (() => {
  let boardElement = null;
  let cardElements = [];

  function init() {
    boardElement = document.getElementById('board');
  }

  function render(cards, onCardClick, gridSize = 4) {
    if (!boardElement) init();

    boardElement.innerHTML = '';
    cardElements = [];

    boardElement.classList.remove('grid-4', 'grid-5', 'grid-6');
    if (gridSize === 5) {
      boardElement.classList.add('grid-5');
    } else if (gridSize === 6) {
      boardElement.classList.add('grid-6');
    }

    cards.forEach((card, index) => {
      const cardEl = createCardElement(card, index, onCardClick);
      cardElements.push(cardEl);
      boardElement.appendChild(cardEl);

      setTimeout(() => {
        cardEl.classList.add('animate-card-entrance');
      }, index * 30);
    });
  }

  function createCardElement(card, index, onCardClick) {
    const cardEl = document.createElement('div');
    cardEl.className = 'card';
    cardEl.dataset.index = index;
    cardEl.dataset.type = card.type;
    cardEl.dataset.id = card.id;

    const cardInner = document.createElement('div');
    cardInner.className = 'card-inner';

    const cardBack = document.createElement('div');
    cardBack.className = 'card-back';

    const cardFront = document.createElement('div');
    cardFront.className = 'card-front';

    const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    icon.classList.add('card-icon');
    icon.setAttribute('viewBox', '0 0 24 24');
    icon.setAttribute('fill', 'none');
    icon.setAttribute('stroke', 'currentColor');
    icon.setAttribute('stroke-width', '2.5');
    icon.setAttribute('stroke-linecap', 'round');
    icon.setAttribute('stroke-linejoin', 'round');

    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttributeNS('http://www.w3.org/1999/xlink', 'href', `#${Cards.getIconSVG(card.type)}`);
    icon.appendChild(use);

    const label = document.createElement('span');
    label.className = 'card-label';
    label.textContent = Cards.getLabel(card.type);

    cardFront.appendChild(icon);
    cardFront.appendChild(label);

    cardInner.appendChild(cardBack);
    cardInner.appendChild(cardFront);

    cardEl.appendChild(cardInner);

    cardEl.addEventListener('click', () => onCardClick(index));

    return cardEl;
  }

  function flipCard(index) {
    const cardEl = cardElements[index];
    if (cardEl && !cardEl.classList.contains('flipped')) {
      cardEl.classList.add('flipped');
    }
  }

  function unflipCard(index) {
    const cardEl = cardElements[index];
    if (cardEl && cardEl.classList.contains('flipped')) {
      cardEl.classList.remove('flipped');
    }
  }

  function markAsMatched(index) {
    const cardEl = cardElements[index];
    if (cardEl) {
      cardEl.classList.add('matched');
    }
  }

  function markAsError(index) {
    const cardEl = cardElements[index];
    if (cardEl) {
      cardEl.classList.add('error');
      setTimeout(() => {
        cardEl.classList.remove('error');
      }, 500);
    }
  }

  function showAllCards() {
    cardElements.forEach(cardEl => {
      cardEl.classList.add('flipped');
    });
  }

  function hideAllCards() {
    cardElements.forEach(cardEl => {
      cardEl.classList.remove('flipped');
    });
  }

  function enableAllCards() {
    cardElements.forEach(cardEl => {
      cardEl.style.pointerEvents = 'auto';
    });
  }

  function disableAllCards() {
    cardElements.forEach(cardEl => {
      cardEl.style.pointerEvents = 'none';
    });
  }

  function getCardElement(index) {
    return cardElements[index];
  }

  function clear() {
    if (boardElement) {
      boardElement.innerHTML = '';
    }
    cardElements = [];
  }

  return {
    init,
    render,
    flipCard,
    unflipCard,
    markAsMatched,
    markAsError,
    showAllCards,
    hideAllCards,
    enableAllCards,
    disableAllCards,
    getCardElement,
    clear
  };
})();
