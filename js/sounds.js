const Sounds = (() => {
  let audioCtx = null;

  function getContext() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioCtx;
  }

  function playTone(frequency, duration, type = 'sine', volume = 0.3) {
    const ctx = getContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);

    gainNode.gain.setValueAtTime(volume, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + duration);
  }

  function playChord(frequencies, duration, type = 'sine', volume = 0.2) {
    frequencies.forEach((freq, i) => {
      setTimeout(() => playTone(freq, duration, type, volume), i * 50);
    });
  }

  return {
    flip() {
      playTone(800, 0.05, 'sine', 0.2);
    },

    matchSuccess() {
      playChord([523, 659, 784], 0.2, 'sine', 0.25);
    },

    matchError() {
      playTone(200, 0.25, 'sawtooth', 0.15);
    },

    payment() {
      playChord([880, 1100, 1320], 0.25, 'sine', 0.2);
    },

    cashback() {
      playTone(1200, 0.15, 'sine', 0.2);
      setTimeout(() => playTone(1400, 0.1, 'sine', 0.15), 100);
    },

    gameOver() {
      playChord([400, 300, 200], 0.4, 'square', 0.15);
    },

    levelUp() {
      playChord([523, 659, 784, 1047], 0.3, 'sine', 0.2);
    },

    debtIncrease() {
      playTone(300, 0.15, 'sawtooth', 0.1);
    },

    debtDecrease() {
      playTone(600, 0.15, 'sine', 0.15);
      setTimeout(() => playTone(800, 0.1, 'sine', 0.1), 80);
    }
  };
})();
