// ===== Formes & couleurs des réponses =====
window.SHAPES = [
  { name: "étoile", color: "#FF3D8B", dark: "#C9165F",
    svg: '<svg viewBox="0 0 100 100"><path d="M50 4l13.5 29 31.5 3.6-23.4 21.4 6.6 31L50 73.5 21.8 89l6.6-31L5 36.6 36.5 33z" fill="#fff"/></svg>' },
  { name: "éclair", color: "#FF8A00", dark: "#C96A00",
    svg: '<svg viewBox="0 0 100 100"><path d="M58 3L16 58h27l-8 39 45-58H52z" fill="#fff"/></svg>' },
  { name: "cœur", color: "#8A4FFF", dark: "#6330D6",
    svg: '<svg viewBox="0 0 100 100"><path d="M50 90S6 62 6 33C6 18 18 8 31 8c9 0 15 5 19 12 4-7 10-12 19-12 13 0 25 10 25 25 0 29-44 57-44 57z" fill="#fff"/></svg>' },
  { name: "lune", color: "#00BFA6", dark: "#008F7C",
    svg: '<svg viewBox="0 0 100 100"><path d="M62 6a44 44 0 1 0 32 64A36 36 0 0 1 62 6z" fill="#fff"/></svg>' }
];

window.esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Relais internet (MQTT sur WebSocket sécurisé, port 443 / 8084 / 8884)
window.BROKERS = [
  "wss://broker.emqx.io:8084/mqtt",
  "wss://broker.hivemq.com:8884/mqtt",
  "wss://test.mosquitto.org:8081/mqtt"
];
(function(){ const s = new URLSearchParams(location.search).get("brk"); if (s) window.BROKERS = s.split(","); })();
window.mqttConnect = function(url, onReady){
  const c = mqtt.connect(url, { clientId: "alg18_" + Math.random().toString(36).slice(2,12), reconnectPeriod: 2000, connectTimeout: 8000, keepalive: 20, clean: true });
  return c;
};

// ===== Musique & bruitages générés (aucun fichier audio nécessaire) =====
window.Sound = (function () {
  let ctx = null, master = null, musicGain = null, sfxGain = null;
  let playing = false, bpm = 118, step = 0, nextTime = 0, timer = null, intense = false;
  const prog = [[48, 52, 55, 60], [55, 59, 62, 67], [57, 60, 64, 69], [53, 57, 60, 65]]; // C G Am F
  const f = m => 440 * Math.pow(2, (m - 69) / 12);

  function init() {
    if (ctx) { if (ctx.state === "suspended") ctx.resume(); return; }
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination);
    musicGain = ctx.createGain(); musicGain.gain.value = 0.22; musicGain.connect(master);
    sfxGain = ctx.createGain(); sfxGain.gain.value = 0.6; sfxGain.connect(master);
  }
  function tone(freq, t, dur, type, vol, dest, attack = 0.005) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest || musicGain); o.start(t); o.stop(t + dur + 0.05);
  }
  let noiseBuf = null;
  function noise(t, dur, vol, hp, dest) {
    if (!noiseBuf) {
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    const s = ctx.createBufferSource(), g = ctx.createGain(), fl = ctx.createBiquadFilter();
    s.buffer = noiseBuf; fl.type = "highpass"; fl.frequency.value = hp;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(fl); fl.connect(g); g.connect(dest || musicGain); s.start(t); s.stop(t + dur + 0.05);
  }
  function kick(t) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.15);
    g.gain.setValueAtTime(0.9, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
    o.connect(g); g.connect(musicGain); o.start(t); o.stop(t + 0.25);
  }
  function schedule() {
    const spb = 60 / bpm / 2; // croches
    while (nextTime < ctx.currentTime + 0.15) {
      const bar = Math.floor(step / 8) % 4, s = step % 8, ch = prog[bar];
      if (s % 2 === 0) kick(nextTime);
      if (s === 2 || s === 6) noise(nextTime, 0.12, 0.25, 1500);
      noise(nextTime, 0.03, intense ? 0.22 : 0.12, 7000);
      tone(f(ch[0] - 12), nextTime, spb * 0.9, "triangle", 0.5);
      const arp = [0, 1, 2, 3, 2, 1, 2, 3][s];
      tone(f(ch[arp] + 12), nextTime, spb * 0.8, "square", intense ? 0.07 : 0.05);
      if (intense && s % 2 === 0) tone(f(ch[3] + 24), nextTime, 0.05, "sine", 0.06);
      nextTime += spb; step++;
    }
  }
  return {
    init,
    get on() { return playing; },
    start() { init(); if (playing) return; playing = true; nextTime = ctx.currentTime + 0.05; timer = setInterval(schedule, 40); },
    stop() { playing = false; clearInterval(timer); },
    toggle() { this.on ? this.stop() : this.start(); return this.on; },
    setIntense(v) { intense = v; bpm = v ? 136 : 118; },
    duck(v) { if (musicGain) musicGain.gain.setTargetAtTime(v ? 0.06 : 0.22, ctx.currentTime, 0.2); },
    tick(last) { if (!ctx) return; const t = ctx.currentTime; tone(last ? 1320 : 990, t, 0.08, "square", 0.25, sfxGain); },
    gong() { if (!ctx) return; const t = ctx.currentTime; [196, 247, 294].forEach(x => tone(x, t, 1.2, "sawtooth", 0.12, sfxGain, 0.01)); },
    reveal() { if (!ctx) return; const t = ctx.currentTime; [72, 76, 79, 84].forEach((m, i) => tone(f(m), t + i * 0.08, 0.5, "triangle", 0.35, sfxGain)); },
    pop() { if (!ctx) return; const t = ctx.currentTime; tone(f(84 + Math.floor(Math.random() * 6)), t, 0.12, "sine", 0.25, sfxGain); },
    whoosh() { if (!ctx) return; noise(ctx.currentTime, 0.4, 0.3, 800, sfxGain); },
    drumroll(sec) {
      if (!ctx) return; const t0 = ctx.currentTime;
      for (let x = 0; x < sec; x += 0.045) noise(t0 + x, 0.06, 0.08 + 0.35 * (x / sec), 900, sfxGain);
      noise(t0 + sec, 2.2, 0.6, 3000, sfxGain); kickAt(t0 + sec);
      function kickAt(t) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(35, t + 0.4); g.gain.setValueAtTime(1, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.5); o.connect(g); g.connect(sfxGain); o.start(t); o.stop(t + 0.6); }
    },
    fanfare() {
      if (!ctx) return; const t = ctx.currentTime;
      const seq = [[60, 0, .14], [60, .15, .14], [60, .3, .14], [64, .45, .45], [62, .95, .14], [64, 1.1, .14], [67, 1.25, 1.2]];
      seq.forEach(([m, d, l]) => { tone(f(m), t + d, l + .2, "sawtooth", 0.13, sfxGain, 0.02); tone(f(m + 7), t + d, l + .2, "square", 0.05, sfxGain, 0.02); tone(f(m - 12), t + d, l + .2, "triangle", 0.25, sfxGain, 0.02); });
    }
  };
})();

