const Rules = (() => {
  function normalizeMatch(typeA, typeB) {
    return [typeA, typeB].sort().join('+');
  }

  const MATCH_EXPLANATIONS = {
    'compra+saldoTotal': {
      title: 'Compra + Saldo Total',
      definition: 'El saldo total es la cantidad completa de dinero que debes a tu banco. Cada compra se suma a esta deuda.',
      effect: 'deuda'
    },
    'compra+cashback': {
      title: 'Compra + Cashback',
      definition: 'El cashback es un beneficio que te devuelve un porcentaje del dinero que gastas con tu tarjeta.',
      effect: 'cashback'
    },
    'pagoTotal+saldoTotal': {
      title: 'Pago Total + Saldo Total',
      definition: 'Pagar el total significa liquidar toda tu deuda antes de la fecha de pago, evitando intereses.',
      effect: 'pago'
    },
    'otroMonto+saldoTotal': {
      title: 'Otro Monto + Saldo Total',
      definition: 'Pagar más del mínimo reduce tu saldo total más rápido y disminuye los intereses que generarás.',
      effect: 'pago'
    },
    'otroMonto+pagoMinimo': {
      title: 'Otro Monto vs Pago Mínimo',
      definition: 'Pagar más del mínimo es mejor que solo pagar el mínimo porque reduces la deuda más rápido.',
      effect: 'pago'
    },
    'mora+saldoTotal': {
      title: 'Mora + Saldo Total',
      definition: 'La mora es un recargo adicional por no pagar ni siquiera el pago mínimo a tiempo.',
      effect: 'penalizacion'
    },
    'limiteCredito+compra': {
      title: 'Límite + Compra',
      definition: 'El límite de crédito es el monto máximo que el banco te permite deber.',
      effect: 'info'
    },
    'pagoTotal+pagoMinimo': {
      title: 'Pago Total + Pago Mínimo',
      definition: 'Al pagar el total, el pago mínimo se vuelve innecesario. Es la mejor decisión financiera.',
      effect: 'bonus'
    },
    'cashback+saldoTotal': {
      title: 'Cashback + Saldo Total',
      definition: 'El cashback acumulado puede aplicarse directamente a tu saldo, reduciendo tu deuda.',
      effect: 'cashback'
    },
    'limiteCredito+saldoTotal': {
      title: 'Límite + Saldo Total',
      definition: 'Tu saldo nunca debe superar el límite. Mantenerlo por debajo del 30% es ideal.',
      effect: 'info'
    },
    'pagoMinimo+saldoTotal': {
      title: 'Pago Mínimo + Saldo Total',
      definition: 'El pago mínimo mantiene tu cuenta activa, pero no reduce significativamente tu deuda.',
      effect: 'pago'
    },
    'interes+saldoTotal': {
      title: 'Interés + Saldo Total',
      definition: 'Los intereses se calculan sobre tu saldo total. Más deuda significa más intereses.',
      effect: 'penalizacion'
    },
    'fechaCorte+compra': {
      title: 'Fecha de Corte + Compra',
      definition: 'Comprar después de la fecha de corte te da casi un mes para pagar sin intereses.',
      effect: 'info'
    },
    'cashback+compra': {
      title: 'Cashback + Compra',
      definition: 'El cashback se calcula como un porcentaje de cada compra que realizas.',
      effect: 'cashback'
    },
    'otroMonto+interes': {
      title: 'Otro Monto + Interés',
      definition: 'Al pagar más del mínimo, reduces el saldo sobre el que se calculan los intereses.',
      effect: 'pago'
    },
    'otroMonto+pagoTotal': {
      title: 'Otro Monto + Pago Total',
      definition: 'Ambos son estrategias de pago. Pago Total elimina intereses, Otro Monto los reduce.',
      effect: 'info'
    }
  };

  const CARD_DEFINITIONS = {
    saldoTotal: {
      title: 'Saldo Total',
      definition: 'Es el dinero total que debes a tu banco. Incluye compras, intereses y cargos. Este monto cambia cada vez que compras o pagas.',
      icon: 'icon-saldo'
    },
    limiteCredito: {
      title: 'Límite de Crédito',
      definition: 'Es el monto máximo que el banco te presta. Si superas este límite, la tarjeta puede ser rechazada. Lo ideal es usar menos del 30%.',
      icon: 'icon-limite'
    },
    compra: {
      title: 'Compra',
      definition: 'Es cuando usas tu tarjeta para pagar algo. Cada compra se suma a tu deuda. Las compras después de la fecha de corte se pagan en el siguiente periodo.',
      icon: 'icon-compra'
    },
    pagoMinimo: {
      title: 'Pago Mínimo',
      definition: 'Es la cantidad mínima que debes pagar para evitar mora. No es recomendable solo pagar esto porque generarás intereses sobre el resto.',
      icon: 'icon-pagoMin'
    },
    pagoTotal: {
      title: 'Pago Total',
      definition: 'Es pagar toda tu deuda antes de la fecha límite. Esta es la mejor decisión financiera porque evitas intereses por completo.',
      icon: 'icon-pagoTotal'
    },
    otroMonto: {
      title: 'Otro Monto',
      definition: 'Es cuando pagas más del pago mínimo pero menos del total. Reduces la deuda y los intereses, pero no los eliminas por completo.',
      icon: 'icon-otroMonto'
    },
    interes: {
      title: 'Interés',
      definition: 'Es el costo que cobra el banco por prestarte dinero. Se calcula como un porcentaje sobre el saldo no pagado. Mientras más debes, más pagas.',
      icon: 'icon-interes'
    },
    cashback: {
      title: 'Cashback',
      definition: 'Es dinero que el banco te devuelve por cada compra que haces. Se acumula y puede usarse para reducir tu deuda o en futuras compras.',
      icon: 'icon-cashback'
    },
    fechaCorte: {
      title: 'Fecha de Corte',
      definition: 'Es el día que el banco cierra el periodo y calcula cuánto debes. Todo lo que compres antes de esta fecha se incluye en el estado de cuenta actual.',
      icon: 'icon-fecha'
    },
    mora: {
      title: 'Mora',
      definition: 'Es un recargo que el banco cobra cuando no pagas ni siquiera el pago mínimo a tiempo. Aumenta tu deuda y puede afectar tu historial crediticio.',
      icon: 'icon-mora'
    },
    fechaLimitePago: {
      title: 'Fecha Límite de Pago',
      definition: 'Es la fecha máxima para pagar sin generar intereses. Si no pagas antes de esta fecha, el banco cobrará intereses sobre tu saldo.',
      icon: 'icon-fechaLimite'
    }
  };

  function getMatchExplanation(typeA, typeB) {
    const defA = CARD_DEFINITIONS[typeA];
    if (defA) {
      return {
        title: defA.title,
        definition: defA.definition,
        effect: 'match',
        icon: defA.icon
      };
    }
    return {
      title: 'Match encontrado',
      definition: 'Cada tipo de carta representa un concepto financiero importante.',
      effect: 'match',
      icon: 'icon-card'
    };
  }

  function formatCurrency(amount) {
    return '$' + Math.round(amount).toLocaleString('es-DO');
  }

  return {
    getMatchExplanation,
    formatCurrency,
    MATCH_EXPLANATIONS
  };
})();
