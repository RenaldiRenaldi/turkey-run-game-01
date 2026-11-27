export function makeAudio() {
  let context;
  let muted = false;
  function tone(frequency, duration, type = "sine", volume = 0.035) {
    if (muted) return;
    try {
      context ??= new AudioContext();
      if (context.state === "suspended") context.resume().catch(() => {});
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = type;
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(volume, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + duration);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start();
      oscillator.stop(context.currentTime + duration);
    } catch { /* Audio is optional. */ }
  }
  return {
    jump: () => tone(380, 0.13, "triangle"),
    throw: () => tone(180, 0.19, "sawtooth", 0.025),
    corn: () => tone(720, 0.12, "sine"),
    hit: () => tone(105, 0.24, "square", 0.03),
    escape: () => { tone(520, 0.16); setTimeout(() => tone(780, 0.24), 100); },
    setMuted(value) { muted = value; },
  };
}
