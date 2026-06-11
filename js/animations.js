const Animations = (() => {
  function showScorePopup(x, y, text, type = 'positive') {
    const popup = document.createElement('div');
    popup.className = `score-popup ${type}`;
    popup.textContent = text;
    popup.style.left = `${x}px`;
    popup.style.top = `${y}px`;

    document.body.appendChild(popup);

    setTimeout(() => {
      popup.remove();
    }, 1000);
  }

  function animateElement(element, animationClass, duration = 500) {
    element.classList.add(animationClass);
    setTimeout(() => {
      element.classList.remove(animationClass);
    }, duration);
  }

  function pulseElement(element) {
    animateElement(element, 'animate-match-pulse', 500);
  }

  function shakeElement(element) {
    animateElement(element, 'animate-game-over', 500);
  }

  function slideIn(element) {
    animateElement(element, 'animate-slide-in', 400);
  }

  function debtIncrease(element) {
    animateElement(element, 'animate-debt-increase', 500);
  }

  function debtDecrease(element) {
    animateElement(element, 'animate-debt-decrease', 500);
  }

  function updateValueWithAnimation(element, newValue, isIncrease = true) {
    const currentText = element.textContent;
    const currentNum = parseInt(currentText.replace(/[^0-9]/g, '')) || 0;

    if (currentNum !== newValue) {
      if (isIncrease) {
        debtIncrease(element);
      } else {
        debtDecrease(element);
      }
    }
  }

  function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.style.display = 'flex';
    }
  }

  function hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.style.display = 'none';
    }
  }

  function hideAllModals() {
    ['gameOverModal', 'levelCompleteModal', 'startModal', 'explanationModal'].forEach(hideModal);
  }

  return {
    showScorePopup,
    animateElement,
    pulseElement,
    shakeElement,
    slideIn,
    debtIncrease,
    debtDecrease,
    updateValueWithAnimation,
    showModal,
    hideModal,
    hideAllModals
  };
})();
