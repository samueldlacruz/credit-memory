const Levels = (() => {
  const LEVELS = {
    1: {
      name: 'Básico',
      description: 'Conceptos fundamentales de tarjetas de crédito',
      cards: ['saldoTotal', 'limiteCredito', 'compra', 'pagoMinimo', 'pagoTotal', 'otroMonto', 'interes', 'cashback', 'fechaLimitePago'],
      gridSize: 4,
      totalPairs: 9,
      timeLimit: null,
      targetScore: 300,
      saldoInicial: 0,
      limiteCredito: 50000
    },
    2: {
      name: 'Intermedio',
      description: 'Intereses, mora y cashback',
      cards: ['saldoTotal', 'limiteCredito', 'compra', 'pagoMinimo', 'pagoTotal', 'otroMonto', 'interes', 'cashback', 'mora', 'fechaCorte', 'fechaLimitePago'],
      gridSize: 5,
      totalPairs: 11,
      timeLimit: 300,
      targetScore: 600,
      saldoInicial: 10000,
      limiteCredito: 50000
    },
    3: {
      name: 'Avanzado',
      description: 'Fechas de corte y estrategias',
      cards: ['saldoTotal', 'limiteCredito', 'compra', 'pagoMinimo', 'pagoTotal', 'otroMonto', 'interes', 'cashback', 'mora', 'fechaCorte', 'fechaLimitePago'],
      gridSize: 5,
      totalPairs: 11,
      timeLimit: 240,
      targetScore: 1000,
      saldoInicial: 20000,
      limiteCredito: 50000
    },
    4: {
      name: 'Experto',
      description: 'Optimización financiera total',
      cards: ['saldoTotal', 'limiteCredito', 'compra', 'pagoMinimo', 'pagoTotal', 'otroMonto', 'interes', 'cashback', 'mora', 'fechaCorte', 'fechaLimitePago'],
      gridSize: 5,
      totalPairs: 11,
      timeLimit: 180,
      targetScore: 1500,
      saldoInicial: 30000,
      limiteCredito: 50000
    }
  };

  function getLevel(nivel) {
    return LEVELS[nivel] || LEVELS[1];
  }

  function getMaxLevel() {
    return Object.keys(LEVELS).length;
  }

  function getGridSize(nivel) {
    const level = getLevel(nivel);
    return level.gridSize;
  }

  function getTotalPairs(nivel) {
    const level = getLevel(nivel);
    return level.totalPairs;
  }

  function getTimeLimit(nivel) {
    const level = getLevel(nivel);
    return level.timeLimit;
  }

  function getTargetScore(nivel) {
    const level = getLevel(nivel);
    return level.targetScore;
  }

  function getAvailableCards(nivel) {
    const level = getLevel(nivel);
    return level.cards;
  }

  function getSaldoInicial(nivel) {
    const level = getLevel(nivel);
    return level.saldoInicial;
  }

  function getLimiteCredito(nivel) {
    const level = getLevel(nivel);
    return level.limiteCredito;
  }

  function formatTime(seconds) {
    if (seconds === null) return '--:--';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  return {
    LEVELS,
    getLevel,
    getMaxLevel,
    getGridSize,
    getTotalPairs,
    getTimeLimit,
    getTargetScore,
    getAvailableCards,
    getSaldoInicial,
    getLimiteCredito,
    formatTime
  };
})();
