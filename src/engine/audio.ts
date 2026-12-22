// Moteur audio (WebAudio).
// Deux bandes-son au choix (Options > BANDE-SON) :
//  - « MUSIQUES LIBRES » : musiques et bruitages enregistrés, libres de droits (CC0, voir CREDITS-AUDIO.md) ;
//  - « SYNTHÉ MAISON » : synthé chiptune généré à la volée (ondes pulse 12.5/25/50 %, triangle, bruit).
// Si un fichier manque ou ne se décode pas, on retombe automatiquement sur le synthé.
import { TRACKS, type TrackDef } from './music';
import { MUSIC_URLS, SFX_URLS } from './assets';

export type Wave = 'p12' | 'p25' | 'p50' | 'tri' | 'saw' | 'sine' | 'noise';

export type Sfx =
  | 'cursor' | 'select' | 'cancel' | 'text' | 'error' | 'hit' | 'crit' | 'hurt'
  | 'heal' | 'coin' | 'levelup' | 'shield' | 'appear' | 'defeat' | 'roar' | 'warp'
  | 'step' | 'buy' | 'open' | 'combo' | 'thud' | 'unlock' | 'death' | 'victory' | 'bosswin' | 'gameover';

/** Volume relatif de chaque bruitage enregistré (les fichiers n'ont pas tous le même niveau). */
const SFX_GAIN: Partial<Record<string, number>> = {
  cursor: 0.7, select: 0.5, cancel: 1.2, open: 0.7, heal: 0.6, combo: 0.6, unlock: 0.7, coin: 0.9,
  crit: 1.05, hurt: 1.2, roar: 0.8, death: 1.15, gameover: 0.8, appear: 0.5, warp: 0.6, levelup: 0.9,
};
/** Bruitages très fréquents et discrets : on garde la version synthé. */
const SYNTH_ONLY = new Set<Sfx>(['text', 'step']);
/** Jingles qui n'existent qu'en fichier (avec le synthé, la musique de victoire/défaite s'en charge). */
const FILE_ONLY = new Set<Sfx>(['victory', 'bosswin', 'gameover']);
/** Bruitages dont la hauteur varie légèrement à chaque fois (moins répétitif). */
const JITTER = new Set(['hit', 'hit2', 'hurt', 'coin', 'cursor', 'thud', 'defeat', 'appear']);
/** Niveau des musiques enregistrées sur le bus musique. */
const MUSIC_GAIN = 1.1;

/**
 * Une musique se demande sous la forme « fichier|synthé » (ex. « grasslands|map ») :
 * le fichier est joué avec la bande-son libre, la piste de synthé sinon.
 * Fichier vide (« |gameover ») : silence avec la bande-son libre. Sans « | » : synthé seulement.
 */
function splitDesc(d: string): { file: string | null | undefined; synth: string } {
  const i = d.indexOf('|');
  if (i < 0) return { file: undefined, synth: d };
  return { file: d.slice(0, i) || null, synth: d.slice(i + 1) };
}

interface ToneOpts {
  wave: Wave;
  f: number;
  f2?: number;
  at?: number;
  d: number;
  v: number;
  a?: number;
  r?: number;
  vib?: number;
  filter?: BiquadFilterType;
  music?: boolean;
}

function noteFreq(name: string): number {
  const m = /^([A-G])([#b]?)(-?\d)$/.exec(name);
  if (!m) return 0;
  const base: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  let semi = base[m[1]];
  if (m[2] === '#') semi++;
  if (m[2] === 'b') semi--;
  const midi = 12 * (parseInt(m[3], 10) + 1) + semi;
  return 440 * Math.pow(2, (midi - 69) / 12);
}

interface ParsedCh {
  wave: Wave;
  v: number;
  len: number;
  events: Map<number, { len: number; note: string }>;
}

function parsePattern(p: string): { len: number; events: Map<number, { len: number; note: string }> } {
  const toks = p.trim().split(/\s+/).filter((t) => t !== '|');
  const events = new Map<number, { len: number; note: string }>();
  let last: { len: number; note: string } | null = null;
  toks.forEach((tok, i) => {
    if (tok === '-') {
      if (last) last.len++;
    } else if (tok === '.') {
      last = null;
    } else {
      last = { len: 1, note: tok };
      events.set(i, last);
    }
  });
  return { len: toks.length, events };
}

class Sequencer {
  private chans: ParsedCh[];
  private stepDur: number;
  private total: number;
  private step = 0;
  private next = 0;
  private timer: number | undefined;
  stopped = false;

  constructor(private eng: AudioEngine, private track: TrackDef, private onEnd?: () => void) {
    this.stepDur = 60 / track.bpm / track.spb;
    this.chans = track.ch.map((c) => ({ wave: c.wave, v: c.v, ...parsePattern(c.p) }));
    this.total = Math.max(...this.chans.map((c) => c.len));
  }

  start(): void {
    const ctx = this.eng.ctx!;
    this.next = ctx.currentTime + 0.08;
    this.timer = window.setInterval(() => this.tick(), 25);
    this.tick();
  }

  stop(): void {
    this.stopped = true;
    if (this.timer !== undefined) clearInterval(this.timer);
  }

  private tick(): void {
    const ctx = this.eng.ctx;
    if (!ctx || this.stopped) return;
    while (this.next < ctx.currentTime + 0.16) {
      if (!this.track.loop && this.step >= this.total) {
        const endAt = (this.next - ctx.currentTime) * 1000;
        this.stop();
        if (this.onEnd) setTimeout(this.onEnd, Math.max(0, endAt));
        return;
      }
      for (const ch of this.chans) {
        const s = this.track.loop ? this.step % ch.len : this.step;
        const ev = ch.events.get(s);
        if (ev) this.play(ch, ev, this.next);
      }
      this.next += this.stepDur;
      this.step++;
    }
  }

  private play(ch: ParsedCh, ev: { len: number; note: string }, t: number): void {
    const d = ev.len * this.stepDur * 0.92;
    if (ch.wave === 'noise') {
      const v = ch.v;
      switch (ev.note) {
        case 'k':
          this.eng.tone({ wave: 'tri', f: 160, f2: 40, at: t, d: 0.12, v: v * 2.6, music: true });
          break;
        case 's':
          this.eng.tone({ wave: 'noise', f: 1800, filter: 'bandpass', at: t, d: 0.11, v: v * 1.8, music: true });
          break;
        case 'h':
          this.eng.tone({ wave: 'noise', f: 7000, filter: 'highpass', at: t, d: 0.03, v, music: true });
          break;
        case 'o':
          this.eng.tone({ wave: 'noise', f: 6000, filter: 'highpass', at: t, d: 0.13, v, music: true });
          break;
      }
      return;
    }
    const f = noteFreq(ev.note);
    if (f > 0) this.eng.tone({ wave: ch.wave, f, at: t, d, v: ch.v, a: 0.004, r: Math.min(0.06, d * 0.4), music: true });
  }
}

export class AudioEngine {
  ctx: AudioContext | null = null;
  private master!: GainNode;
  private sfxBus!: GainNode;
  private musicBus!: GainNode;
  private waves = new Map<string, PeriodicWave>();
  private noise!: AudioBuffer;
  private seq: Sequencer | null = null;
  private seqName: string | null = null;
  private current: string | null = null;
  private lastText = 0;
  musicVol = 0.5;
  sfxVol = 0.7;
  masterVol = 0.8;
  /** true : musiques et bruitages enregistrés ; false : synthé maison. */
  useFiles = true;
  private samples = new Map<string, AudioBuffer>();
  private samplesLoading: Promise<void> | null = null;
  private musicCache = new Map<string, Promise<AudioBuffer>>();
  private fileKey: string | null = null;
  private fileNode: { src: AudioBufferSourceNode; g: GainNode } | null = null;
  private musicToken = 0;

  unlock(): void {
    if (!this.ctx) {
      const C = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!C) return;
      const ctx = new C();
      this.ctx = ctx;
      this.master = ctx.createGain();
      this.master.gain.value = 0.85;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.ratio.value = 4;
      this.master.connect(comp).connect(ctx.destination);
      this.sfxBus = ctx.createGain();
      this.musicBus = ctx.createGain();
      this.sfxBus.connect(this.master);
      this.musicBus.connect(this.master);
      for (const [name, duty] of [['p12', 0.125], ['p25', 0.25], ['p50', 0.5]] as const) {
        const n = 48;
        const real = new Float32Array(n);
        const imag = new Float32Array(n);
        for (let k = 1; k < n; k++) real[k] = (2 / (k * Math.PI)) * Math.sin(k * Math.PI * duty);
        this.waves.set(name, ctx.createPeriodicWave(real, imag));
      }
      this.noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const data = this.noise.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      this.applyVolumes();
      document.addEventListener('visibilitychange', () => {
        if (!this.ctx) return;
        if (document.hidden) this.ctx.suspend();
        else this.ctx.resume();
      });
      void this.loadSamples();
      const want = this.current;
      this.current = null;
      if (want) this.music(want);
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
  }

  applyVolumes(): void {
    if (!this.ctx) return;
    this.master.gain.value = this.masterVol * 1.05;
    this.musicBus.gain.value = this.musicVol * 0.9;
    this.sfxBus.gain.value = this.sfxVol;
  }

  setVolumes(music: number, sfx: number, master = this.masterVol): void {
    this.musicVol = music;
    this.sfxVol = sfx;
    this.masterVol = master;
    this.applyVolumes();
  }

  /** Change de bande-son (fichiers libres ou synthé) et relance la musique en cours. */
  setSoundtrack(files: boolean): void {
    if (files === this.useFiles) return;
    this.useFiles = files;
    const d = this.current;
    this.current = null;
    this.stopSeq();
    this.stopFile(0.15);
    if (d) this.music(d);
  }

  // ---------- Fichiers audio ----------
  private decode(b: ArrayBuffer): Promise<AudioBuffer> {
    const ctx = this.ctx!;
    return new Promise((res, rej) => {
      // ancienne API à rappels (Safari) + promesse (navigateurs récents)
      const r = ctx.decodeAudioData(b, res, rej) as Promise<AudioBuffer> | undefined;
      r?.then(res, rej);
    });
  }

  private loadSamples(): Promise<void> {
    if (!this.samplesLoading) {
      this.samplesLoading = Promise.all(
        Object.entries(SFX_URLS).map(async ([k, url]) => {
          try {
            const r = await fetch(url);
            this.samples.set(k, await this.decode(await r.arrayBuffer()));
          } catch {
            /* ce bruitage restera en version synthé */
          }
        }),
      ).then(() => undefined);
    }
    return this.samplesLoading;
  }

  private playSample(key: string): boolean {
    const ctx = this.ctx;
    const buf = this.samples.get(key);
    if (!ctx || !buf) return false;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    if (JITTER.has(key)) src.playbackRate.value = 0.96 + Math.random() * 0.08;
    const g = ctx.createGain();
    g.gain.value = SFX_GAIN[key] ?? 1;
    src.connect(g).connect(this.sfxBus);
    src.start();
    return true;
  }

  private loadMusic(key: string): Promise<AudioBuffer> {
    let p = this.musicCache.get(key);
    if (p) {
      // la piste redevient la plus récente
      this.musicCache.delete(key);
      this.musicCache.set(key, p);
      return p;
    }
    p = fetch(MUSIC_URLS[key])
      .then((r) => {
        if (!r.ok) throw new Error(`musique ${key} introuvable`);
        return r.arrayBuffer();
      })
      .then((b) => this.decode(b));
    p.catch(() => this.musicCache.delete(key));
    this.musicCache.set(key, p);
    // on garde au plus 3 pistes décodées en mémoire (~30 Mo chacune)
    for (const k of this.musicCache.keys()) {
      if (this.musicCache.size <= 3) break;
      if (k !== key && k !== this.fileKey) this.musicCache.delete(k);
    }
    return p;
  }

  /** Prépare une musique à l'avance (ex. celle du combat pendant qu'on est sur la carte). */
  prefetch(desc: string): void {
    if (!this.ctx || !this.useFiles) return;
    const { file } = splitDesc(desc);
    if (file && MUSIC_URLS[file]) this.loadMusic(file).catch(() => undefined);
  }

  private async playFile(key: string, synth: string): Promise<void> {
    if (this.fileKey === key) return;
    this.stopFile();
    this.fileKey = key;
    const token = ++this.musicToken;
    let buf: AudioBuffer;
    try {
      buf = await this.loadMusic(key);
    } catch {
      // fichier illisible : on retombe sur le synthé
      if (token === this.musicToken) {
        this.fileKey = null;
        this.playSeq(synth, this.current);
      }
      return;
    }
    const ctx = this.ctx;
    if (!ctx || token !== this.musicToken || this.fileKey !== key) return;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const g = ctx.createGain();
    const t = ctx.currentTime;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(MUSIC_GAIN, t + 0.35);
    src.connect(g).connect(this.musicBus);
    src.start(t);
    this.fileNode = { src, g };
  }

  private stopFile(fade = 0.4): void {
    this.musicToken++;
    this.fileKey = null;
    const n = this.fileNode;
    this.fileNode = null;
    if (!n || !this.ctx) return;
    const t = this.ctx.currentTime;
    n.g.gain.cancelScheduledValues(t);
    n.g.gain.setValueAtTime(n.g.gain.value, t);
    n.g.gain.linearRampToValueAtTime(0, t + fade);
    n.src.stop(t + fade + 0.05);
  }

  private stopSeq(): void {
    this.seq?.stop();
    this.seq = null;
    this.seqName = null;
  }

  private playSeq(name: string, desc: string | null, onEnd?: () => void): void {
    if (this.seqName === name && this.seq && !this.seq.stopped) return;
    this.stopSeq();
    const tr = TRACKS[name];
    if (!tr || !this.ctx) return;
    this.seqName = name;
    this.seq = new Sequencer(this, tr, () => {
      if (this.current === desc) this.current = null;
      onEnd?.();
    });
    this.seq.start();
  }

  tone(o: ToneOpts): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const t0 = o.at ?? ctx.currentTime;
    const a = o.a ?? 0.004;
    const r = o.r ?? 0.03;
    const tEnd = t0 + o.d;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(o.v, t0 + a);
    g.gain.setValueAtTime(o.v, Math.max(t0 + a, tEnd - r));
    g.gain.linearRampToValueAtTime(0, tEnd);
    g.connect(o.music ? this.musicBus : this.sfxBus);
    if (o.wave === 'noise') {
      const src = ctx.createBufferSource();
      src.buffer = this.noise;
      src.loop = true;
      const filt = ctx.createBiquadFilter();
      filt.type = o.filter ?? 'highpass';
      filt.frequency.value = o.f;
      if (o.f2) filt.frequency.exponentialRampToValueAtTime(o.f2, tEnd);
      src.connect(filt).connect(g);
      src.start(t0, Math.random() * 0.5);
      src.stop(tEnd + 0.02);
      return;
    }
    const osc = ctx.createOscillator();
    const pw = this.waves.get(o.wave);
    if (pw) osc.setPeriodicWave(pw);
    else osc.type = o.wave === 'tri' ? 'triangle' : o.wave === 'saw' ? 'sawtooth' : 'sine';
    osc.frequency.setValueAtTime(o.f, t0);
    if (o.f2) osc.frequency.exponentialRampToValueAtTime(o.f2, tEnd);
    if (o.vib) {
      const lfo = ctx.createOscillator();
      const lg = ctx.createGain();
      lfo.frequency.value = 7;
      lg.gain.value = o.vib;
      lfo.connect(lg).connect(osc.frequency);
      lfo.start(t0);
      lfo.stop(tEnd);
    }
    osc.connect(g);
    osc.start(t0);
    osc.stop(tEnd + 0.02);
  }

  private seqNotes(wave: Wave, notes: number[], step: number, v: number, d = step): void {
    const t = this.ctx!.currentTime;
    notes.forEach((f, i) => this.tone({ wave, f, at: t + i * step, d, v }));
  }

  sfx(name: Sfx): void {
    const ctx = this.ctx;
    if (!ctx) return;
    if (this.useFiles && !SYNTH_ONLY.has(name)) {
      const key = name === 'hit' && Math.random() < 0.5 ? 'hit2' : name;
      if (this.playSample(key)) return;
    }
    if (FILE_ONLY.has(name)) return;
    const t = ctx.currentTime;
    switch (name) {
      case 'cursor': this.tone({ wave: 'p25', f: 880, d: 0.04, v: 0.1 }); break;
      case 'select':
        this.tone({ wave: 'p25', f: 660, d: 0.05, v: 0.12 });
        this.tone({ wave: 'p25', f: 1320, at: t + 0.05, d: 0.08, v: 0.12 });
        break;
      case 'cancel': this.tone({ wave: 'p25', f: 520, f2: 240, d: 0.12, v: 0.12 }); break;
      case 'text': {
        const now = performance.now();
        if (now - this.lastText < 45) return;
        this.lastText = now;
        this.tone({ wave: 'p50', f: 1046 + Math.random() * 80, d: 0.018, v: 0.03 });
        break;
      }
      case 'error':
        this.tone({ wave: 'p50', f: 150, d: 0.12, v: 0.14 });
        this.tone({ wave: 'p50', f: 120, at: t + 0.13, d: 0.2, v: 0.14 });
        break;
      case 'hit':
        this.tone({ wave: 'noise', f: 900, filter: 'highpass', d: 0.12, v: 0.28 });
        this.tone({ wave: 'p25', f: 440, f2: 90, d: 0.16, v: 0.16 });
        break;
      case 'crit':
        this.tone({ wave: 'noise', f: 700, filter: 'highpass', d: 0.18, v: 0.32 });
        this.tone({ wave: 'p12', f: 1500, f2: 3200, d: 0.16, v: 0.12 });
        this.tone({ wave: 'p25', f: 520, f2: 70, at: t + 0.06, d: 0.22, v: 0.16 });
        break;
      case 'hurt':
        this.tone({ wave: 'saw', f: 230, f2: 55, d: 0.3, v: 0.16 });
        this.tone({ wave: 'noise', f: 1400, filter: 'lowpass', d: 0.25, v: 0.25 });
        break;
      case 'heal': this.seqNotes('tri', [523, 659, 784, 1046, 1318], 0.07, 0.22); break;
      case 'coin':
        this.tone({ wave: 'p25', f: 988, d: 0.07, v: 0.1 });
        this.tone({ wave: 'p25', f: 1319, at: t + 0.07, d: 0.22, v: 0.1 });
        break;
      case 'buy': this.seqNotes('p25', [784, 988, 1319], 0.06, 0.1); break;
      case 'levelup': this.seqNotes('p25', [523, 659, 784, 1046, 784, 1046, 1318], 0.075, 0.12); break;
      case 'shield': this.tone({ wave: 'p12', f: 300, f2: 1400, d: 0.28, v: 0.12 }); break;
      case 'appear':
        this.tone({ wave: 'p50', f: 180, f2: 900, d: 0.22, v: 0.1 });
        this.tone({ wave: 'noise', f: 3000, filter: 'highpass', d: 0.1, v: 0.08 });
        break;
      case 'defeat':
        this.tone({ wave: 'p25', f: 900, f2: 90, d: 0.45, v: 0.12 });
        this.tone({ wave: 'noise', f: 2500, f2: 200, filter: 'lowpass', d: 0.5, v: 0.22 });
        break;
      case 'roar':
        this.tone({ wave: 'saw', f: 95, f2: 55, d: 0.9, v: 0.18, vib: 9 });
        this.tone({ wave: 'noise', f: 600, filter: 'lowpass', d: 0.8, v: 0.18 });
        break;
      case 'warp': this.tone({ wave: 'p25', f: 180, f2: 2400, d: 0.55, v: 0.1 }); break;
      case 'step': this.tone({ wave: 'noise', f: 2500, filter: 'highpass', d: 0.02, v: 0.03 }); break;
      case 'open': this.seqNotes('p25', [392, 523, 659], 0.05, 0.1); break;
      case 'combo': this.tone({ wave: 'p12', f: 1046, f2: 2093, d: 0.12, v: 0.1 }); break;
      case 'thud':
        this.tone({ wave: 'tri', f: 160, f2: 40, d: 0.2, v: 0.4 });
        this.tone({ wave: 'noise', f: 500, filter: 'lowpass', d: 0.1, v: 0.2 });
        break;
      case 'unlock': this.seqNotes('p25', [659, 784, 988, 1319], 0.06, 0.1); break;
      case 'death':
        this.tone({ wave: 'saw', f: 420, f2: 40, d: 1.1, v: 0.16, vib: 12 });
        this.tone({ wave: 'noise', f: 2000, f2: 120, filter: 'lowpass', d: 0.9, v: 0.2 });
        break;
    }
  }

  /**
   * Joue une musique (« fichier|synthé », voir splitDesc) ; ne fait rien si elle est déjà en cours.
   * Deux demandes qui partagent le même fichier ne relancent pas le morceau.
   */
  music(desc: string | null, onEnd?: () => void): void {
    const playing = this.fileKey !== null || (this.seq !== null && !this.seq.stopped);
    if (desc === this.current && playing) return;
    this.current = desc;
    if (!this.ctx) return;
    if (!desc) {
      this.stopSeq();
      this.stopFile();
      return;
    }
    const { file, synth } = splitDesc(desc);
    if (this.useFiles && file !== undefined) {
      this.stopSeq();
      if (file === null) {
        this.stopFile();
        return;
      }
      if (MUSIC_URLS[file]) {
        void this.playFile(file, synth);
        return;
      }
    }
    this.stopFile();
    this.playSeq(synth, desc, onEnd);
  }

  /** true si des musiques enregistrées sont disponibles. */
  get hasFiles(): boolean {
    return Object.keys(MUSIC_URLS).length > 0;
  }

  get currentTrack(): string | null {
    return this.current;
  }
}

export const audio = new AudioEngine();
