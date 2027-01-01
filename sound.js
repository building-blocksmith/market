/* Market's two sounds, both from Block Tray: the recorded wooden tap when a bill lands on the shopkeeper's
   tray, and the soft ding, made here in code, when the food goes into her basket. iPad Safari lets
   a sound play on its own only after her own touch has started or loaded it. The tap starts with her first
   bill, and ready() loads the ding when she taps the checkmark. */
const MarketSound = (() => {
  const dingPitch = 1046.5; // C6
  function dingSamples(sampleRate) {
    const samples = new Float32Array(Math.round(sampleRate * 1.3));
    // [multiple of the pitch, level, decay in seconds]
    const partials = [[1, 1, 0.42], [2, 0.22, 0.2], [3.01, 0.07, 0.11], [4.2, 0.04, 0.06]];
    let peak = 0;
    for (let i = 0; i < samples.length; i += 1) {
      const time = i / sampleRate;
      let value = 0;
      for (const [ratio, level, decay] of partials) value += Math.sin(2 * Math.PI * dingPitch * ratio * time) * level * Math.exp(-time / decay);
      samples[i] = value * Math.min(1, time / 0.004) * Math.min(1, (samples.length - i - 1) / (sampleRate * 0.03));
      peak = Math.max(peak, Math.abs(samples[i]));
    }
    for (let i = 0; i < samples.length; i += 1) samples[i] *= 0.25 / peak;
    return samples;
  }

  function wavFile(samples, sampleRate) {
    const data = new DataView(new ArrayBuffer(44 + samples.length * 2));
    const text = (offset, value) => [...value].forEach((c, i) => data.setUint8(offset + i, c.charCodeAt(0)));
    text(0, 'RIFF'); data.setUint32(4, 36 + samples.length * 2, true); text(8, 'WAVE');
    text(12, 'fmt '); data.setUint32(16, 16, true); data.setUint16(20, 1, true); data.setUint16(22, 1, true);
    data.setUint32(24, sampleRate, true); data.setUint32(28, sampleRate * 2, true);
    data.setUint16(32, 2, true); data.setUint16(34, 16, true);
    text(36, 'data'); data.setUint32(40, samples.length * 2, true);
    samples.forEach((value, i) => data.setInt16(44 + i * 2, Math.round(value * 32767), true));
    return URL.createObjectURL(new Blob([data], { type: 'audio/wav' }));
  }

  const tap = document.querySelector('#wood-tap');
  const ding = new Audio(wavFile(dingSamples(44100), 44100));
  ding.id = 'ding';
  ding.preload = 'auto';
  let on = true;
  let loaded = false;

  function play(sound) {
    if (!on) return;
    try {
      sound.currentTime = 0;
      sound.play().catch(() => {});
    } catch {
      // The game works without sound.
    }
  }

  return {
    tap: () => play(tap),
    ding: () => play(ding),
    ready() { if (!loaded) { loaded = true; ding.load(); } },
    get on() { return on; },
    set on(value) { on = value; if (!on) { tap.pause(); ding.pause(); } },
  };
})();
