const GameState = (() => {
  const STORAGE_KEY = 'credit-memory-state';

  const INITIAL_STATE = {
    cashback: 0,
    monto: 5000,
    matches: 0,
    nivel: 1,
    totalMatches: 9,
    cartasVolteadas: [],
    cartasEmparejadas: [],
    juegoActivo: false
  };

  let state = { ...INITIAL_STATE };

  function reset() {
    state = { ...INITIAL_STATE };
  }

  function get() {
    return state;
  }

  function set(newState) {
    state = { ...state, ...newState };
  }

  function reduceMonto(amount) {
    state.monto = Math.max(0, state.monto - amount);
  }

  function addCashback(amount) {
    state.cashback += amount;
  }

  function addMatch() {
    state.matches++;
  }

  function addMatchedCard(cardId) {
    if (!state.cartasEmparejadas.includes(cardId)) {
      state.cartasEmparejadas.push(cardId);
    }
  }

  function isGameOver() {
    return state.monto <= 0;
  }

  function isLevelComplete() {
    return state.matches >= state.totalMatches;
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('No se pudo guardar el estado:', e);
    }
  }

  function load() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        state = { ...INITIAL_STATE, ...JSON.parse(saved) };
        return true;
      }
    } catch (e) {
      console.warn('No se pudo cargar el estado:', e);
    }
    return false;
  }

  function clear() {
    localStorage.removeItem(STORAGE_KEY);
  }

  return {
    INITIAL_STATE,
    reset,
    get,
    set,
    reduceMonto,
    addCashback,
    addMatch,
    addMatchedCard,
    isGameOver,
    isLevelComplete,
    save,
    load,
    clear
  };
})();
