// Small extras: magnetic buttons, cursor light, ambient sound generated in code (off by default).

export function initMagnetic(reduced) {
  if (reduced || !matchMedia('(pointer: fine)').matches) return;
  document.querySelectorAll('.magnetic').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.25, y = (e.clientY - r.top - r.height / 2) * 0.3;
      el.style.transform = `translate(${x}px, ${y}px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
}

export function initCursorLight(reduced) {
  if (reduced || !matchMedia('(pointer: fine)').matches) return;
  let raf = 0, x = 0, y = 0;
  window.addEventListener('pointermove', (e) => {
    x = e.clientX; y = e.clientY;
    if (!raf) raf = requestAnimationFrame(() => {
      raf = 0;
      document.documentElement.style.setProperty('--mx', x + 'px');
      document.documentElement.style.setProperty('--my', y + 'px');
    });
  }, { passive: true });
}

// Ambient: filtered noise (wind) + a soft low drone; a deeper rumble during the war scenes.
export class Ambient {
  constructor(btn) {
    this.btn = btn; this.on = false; this.ctx = null; this.mood = 0;
    btn.addEventListener('click', () => this.toggle());
  }
  build() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    const c = this.ctx = new AC();
    this.master = c.createGain(); this.master.gain.value = 0; this.master.connect(c.destination);
    // brown noise buffer
    const len = c.sampleRate * 4, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.2; }
    const noise = c.createBufferSource(); noise.buffer = buf; noise.loop = true;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 520; lp.Q.value = 0.7;
    const lfo = c.createOscillator(); lfo.frequency.value = 0.07;
    const lfoGain = c.createGain(); lfoGain.gain.value = 260; lfo.connect(lfoGain); lfoGain.connect(lp.frequency);
    const windGain = c.createGain(); windGain.gain.value = 0.55;
    noise.connect(lp); lp.connect(windGain); windGain.connect(this.master);
    // drone
    this.drone = c.createGain(); this.drone.gain.value = 0.05; this.drone.connect(this.master);
    [55, 82.4, 110.3].forEach((f, i) => { const o = c.createOscillator(); o.type = i === 2 ? 'triangle' : 'sine'; o.frequency.value = f; o.detune.value = (i - 1) * 4; o.connect(this.drone); o.start(); });
    // war rumble
    this.rumble = c.createGain(); this.rumble.gain.value = 0;
    const r = c.createOscillator(); r.type = 'sawtooth'; r.frequency.value = 41;
    const rl = c.createBiquadFilter(); rl.type = 'lowpass'; rl.frequency.value = 120;
    r.connect(rl); rl.connect(this.rumble); this.rumble.connect(this.master); r.start();
    noise.start(); lfo.start();
    return true;
  }
  toggle() {
    if (!this.ctx && !this.build()) return;
    this.on = !this.on;
    if (this.ctx.state === 'suspended') this.ctx.resume();
    const t = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(t);
    this.master.gain.setTargetAtTime(this.on ? 0.22 : 0, t, 0.4);
    this.btn.setAttribute('aria-pressed', String(this.on));
    this.btn.querySelector('.sound__state').textContent = this.on ? 'pornit' : 'oprit';
  }
  setMood(war) {
    if (!this.ctx || !this.on || Math.abs(war - this.mood) < 0.02) return;
    this.mood = war;
    const t = this.ctx.currentTime;
    this.rumble.gain.setTargetAtTime(war * 0.08, t, 0.5);
  }
}
