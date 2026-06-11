const Cards = (() => {
  const CARD_TYPES = {
    saldoTotal: {
      id: 'saldoTotal',
      label: 'Saldo Total',
      icon: 'icon-saldo',
      color: 'var(--card-saldo)',
      description: 'Deuda total en tiempo real'
    },
    limiteCredito: {
      id: 'limiteCredito',
      label: 'Límite',
      icon: 'icon-limite',
      color: 'var(--card-limite)',
      description: 'Límite máximo de crédito'
    },
    compra: {
      id: 'compra',
      label: 'Compra',
      icon: 'icon-compra',
      color: 'var(--card-compra)',
      description: 'Realizar una compra con la tarjeta'
    },
    pagoMinimo: {
      id: 'pagoMinimo',
      label: 'Pago Mínimo',
      icon: 'icon-pagoMin',
      color: 'var(--card-pagoMin)',
      description: 'Pago mínimo requerido'
    },
    pagoTotal: {
      id: 'pagoTotal',
      label: 'Pago Total',
      icon: 'icon-pagoTotal',
      color: 'var(--card-pagoTotal)',
      description: 'Pagar toda la deuda'
    },
    otroMonto: {
      id: 'otroMonto',
      label: 'Otro Monto',
      icon: 'icon-otroMonto',
      color: 'var(--card-otroMonto)',
      description: 'Pagar más del mínimo sin pagar todo'
    },
    interes: {
      id: 'interes',
      label: 'Interés',
      icon: 'icon-interes',
      color: 'var(--card-interes)',
      description: 'Costo por no pagar a tiempo'
    },
    cashback: {
      id: 'cashback',
      label: 'Cashback',
      icon: 'icon-cashback',
      color: 'var(--card-cashback)',
      description: 'Dinero devuelto por compras'
    },
    fechaCorte: {
      id: 'fechaCorte',
      label: 'Fecha Corte',
      icon: 'icon-fecha',
      color: 'var(--card-fecha)',
      description: 'Día de cierre del periodo'
    },
    mora: {
      id: 'mora',
      label: 'Mora',
      icon: 'icon-mora',
      color: 'var(--card-mora)',
      description: 'Recargo por pago tardío'
    },
    fechaLimitePago: {
      id: 'fechaLimitePago',
      label: 'Fecha Límite',
      icon: 'icon-fechaLimite',
      color: 'var(--card-fechaLimite)',
      description: 'Fecha máxima para pagar sin intereses'
    }
  };

  const CARD_AMOUNTS = {
    saldoTotal: 5000,
    compra: 2000,
    pagoMinimo: 1000,
    pagoTotal: 3000,
    interes: 500,
    mora: 1000
  };

  function getCardType(typeId) {
    return CARD_TYPES[typeId];
  }

  function getCardAmount(typeId) {
    return CARD_AMOUNTS[typeId] || 0;
  }

  function getAllTypes() {
    return Object.keys(CARD_TYPES);
  }

  function generatePairs(nivel) {
    let availableTypes;

    switch (nivel) {
      case 1:
        availableTypes = ['saldoTotal', 'limiteCredito', 'compra', 'pagoMinimo', 'pagoTotal', 'otroMonto', 'interes', 'cashback', 'fechaLimitePago'];
        break;
      case 2:
        availableTypes = ['saldoTotal', 'limiteCredito', 'compra', 'pagoMinimo', 'pagoTotal', 'otroMonto', 'interes', 'cashback', 'mora', 'fechaLimitePago'];
        break;
      case 3:
        availableTypes = ['saldoTotal', 'limiteCredito', 'compra', 'pagoMinimo', 'pagoTotal', 'otroMonto', 'interes', 'cashback', 'mora', 'fechaCorte', 'fechaLimitePago'];
        break;
      default:
        availableTypes = getAllTypes();
    }

    const pairs = [];

    availableTypes.forEach(type => {
      pairs.push({ type, id: `${type}_1` });
      pairs.push({ type, id: `${type}_2` });
    });

    return shuffleArray(pairs);
  }

  function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  function getIconSVG(typeId) {
    const cardType = CARD_TYPES[typeId];
    return cardType ? cardType.icon : 'icon-saldo';
  }

  function getLabel(typeId) {
    const cardType = CARD_TYPES[typeId];
    return cardType ? cardType.label : typeId;
  }

  function getColor(typeId) {
    const cardType = CARD_TYPES[typeId];
    return cardType ? cardType.color : '#000';
  }

  function getDescription(typeId) {
    const cardType = CARD_TYPES[typeId];
    return cardType ? cardType.description : '';
  }

  return {
    CARD_TYPES,
    CARD_AMOUNTS,
    getCardType,
    getCardAmount,
    getAllTypes,
    generatePairs,
    shuffleArray,
    getIconSVG,
    getLabel,
    getColor,
    getDescription
  };
})();
