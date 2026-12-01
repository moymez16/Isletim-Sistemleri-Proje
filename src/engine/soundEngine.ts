import { isFeatureEnabled } from '../config/features';

/**
 * Web Audio API ses efektleri sentezleyicisi (Harici .mp3/.wav dosyası YOKTUR).
 * Temel 5 efekt: ding, lock, deadlock, pop, flip
 * Özellik #7 zengin efektler: woodDrop, snatchWhoosh, iceCrackle, glassLift, glassSeal,
 * switchClick, unlock, signalSweep, matchStrike, smokePuff, heavyThud, splitFlap,
 * finaleChime, errorBuzz, pageSlide.
 */

export type SoundEffectName =
  | 'ding'
  | 'lock'
  | 'unlock'
  | 'deadlock'
  | 'pop'
  | 'flip'
  | 'woodDrop'
  | 'snatchWhoosh'
  | 'iceCrackle'
  | 'glassLift'
  | 'glassSeal'
  | 'switchClick'
  | 'signalSweep'
  | 'matchStrike'
  | 'smokePuff'
  | 'heavyThud'
  | 'splitFlap'
  | 'finaleChime'
  | 'errorBuzz'
  | 'pageSlide';

class WebAudioSoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    return this.ctx;
  }

  private createNoiseBuffer(ctx: AudioContext, duration: number, decayPow = 2.0): AudioBuffer {
    const bufferSize = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, decayPow);
    }
    return buffer;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(next: boolean): void {
    this.muted = next;
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    return this.muted;
  }

  /** Pirinç otel servis zili tınısı */
  public ding(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const partials = [
      { freq: 1318.5, gain: 0.13, decay: 0.72 },
      { freq: 2637.0, gain: 0.065, decay: 0.48 },
      { freq: 3951.1, gain: 0.03, decay: 0.3 },
    ];

    for (const p of partials) {
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(p.freq, now);

      gainNode.gain.setValueAtTime(0.0001, now);
      gainNode.gain.linearRampToValueAtTime(p.gain, now + 0.008);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + p.decay + 0.02);
    }
  }

  /** Metalik Mutex asma kilit kapanma tıkı (alçalan tok tık) */
  public lock(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const clicks = [
      { offset: 0, freqStart: 520, freqEnd: 180, gain: 0.14 },
      { offset: 0.055, freqStart: 780, freqEnd: 290, gain: 0.11 },
    ];

    for (const c of clicks) {
      const t = now + c.offset;
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(c.freqStart, t);
      osc.frequency.exponentialRampToValueAtTime(c.freqEnd, t + 0.045);

      gainNode.gain.setValueAtTime(c.gain, t);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(t);
      osc.stop(t + 0.06);
    }
  }

  /** Metalik Mutex kilit açılma sesi (yükselen ferah tık) */
  public unlock(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const clicks = [
      { offset: 0, freqStart: 320, freqEnd: 640, gain: 0.1 },
      { offset: 0.05, freqStart: 540, freqEnd: 960, gain: 0.09 },
    ];

    for (const c of clicks) {
      const t = now + c.offset;
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(c.freqStart, t);
      osc.frequency.exponentialRampToValueAtTime(c.freqEnd, t + 0.045);

      gainNode.gain.setValueAtTime(c.gain, t);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(t);
      osc.stop(t + 0.065);
    }
  }

  /** Kısa dramatik düşük frekanslı Deadlock #6 donma tonu */
  public deadlock(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const freqs = [196.0, 138.59];
    for (const f of freqs) {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gainNode = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.exponentialRampToValueAtTime(f * 0.72, now + 0.55);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(620, now);
      filter.frequency.exponentialRampToValueAtTime(160, now + 0.55);

      gainNode.gain.setValueAtTime(0.0001, now);
      gainNode.gain.linearRampToValueAtTime(0.11, now + 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);

      osc.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.62);
    }
  }

  /** İnce kristal buzlanma çatırtısı (Deadlock donma katmanı) */
  public iceCrackle(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const pings = [
      { t: 0.05, f: 2800 },
      { t: 0.14, f: 3600 },
      { t: 0.24, f: 3150 },
      { t: 0.36, f: 4200 },
    ];
    for (const p of pings) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(p.f, now + p.t);
      osc.frequency.exponentialRampToValueAtTime(p.f * 0.88, now + p.t + 0.08);
      g.gain.setValueAtTime(0.0001, now + p.t);
      g.gain.linearRampToValueAtTime(0.045, now + p.t + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, now + p.t + 0.09);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + p.t);
      osc.stop(now + p.t + 0.1);
    }
  }

  /** Ampul kısa devre kıvılcım patlaması (Slayt 8 Kaos) */
  public pop(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const duration = 0.22;
    const noise = ctx.createBufferSource();
    noise.buffer = this.createNoiseBuffer(ctx, duration, 2.2);

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1450, now);
    filter.Q.setValueAtTime(1.4, now);

    const gainNode = ctx.createGain();
    gainNode.gain.setValueAtTime(0.22, now);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);
    noise.start(now);

    const zap = ctx.createOscillator();
    const zapGain = ctx.createGain();
    zap.type = 'sawtooth';
    zap.frequency.setValueAtTime(460, now);
    zap.frequency.exponentialRampToValueAtTime(95, now + 0.14);
    zapGain.gain.setValueAtTime(0.1, now);
    zapGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);
    zap.connect(zapGain);
    zapGain.connect(ctx.destination);
    zap.start(now);
    zap.stop(now + 0.16);
  }

  /** Mekanik tek kart çevirme tıkı */
  public flip(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const snap = ctx.createBufferSource();
    snap.buffer = this.createNoiseBuffer(ctx, 0.055, 3.2);

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(980, now);
    filter.Q.setValueAtTime(2.0, now);

    const gainNode = ctx.createGain();
    gainNode.gain.setValueAtTime(0.22, now);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.055);

    snap.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);
    snap.start(now);
  }

  /** 3D Split-Flap havalimanı panosu ardışık çift yaprak sesi */
  public splitFlap(): void {
    this.flip();
    window.setTimeout(() => this.flip(), 95);
  }

  /** Ahşap masaya malzeme düşme tıkırtısı (count kadar ardışık) */
  public woodDrop(count = 2): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    for (let i = 0; i < count; i++) {
      const t = now + i * 0.125;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(230 - i * 18, t);
      osc.frequency.exponentialRampToValueAtTime(95, t + 0.065);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.15, t + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.075);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.085);
    }
  }

  /** Masadan hızlı çapraz malzeme kapma çekişi (Slayt 5 Adım 1) */
  public snatchWhoosh(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const noise = ctx.createBufferSource();
    noise.buffer = this.createNoiseBuffer(ctx, 0.22, 1.5);

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(420, now);
    filter.frequency.exponentialRampToValueAtTime(1650, now + 0.11);
    filter.frequency.exponentialRampToValueAtTime(520, now + 0.22);
    filter.Q.setValueAtTime(1.8, now);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.16, now + 0.04);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

    noise.connect(filter);
    filter.connect(g);
    g.connect(ctx.destination);
    noise.start(now);
  }

  /** Cam fanus kalkma sesi (Slayt 3 Adım 1) */
  public glassLift(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(1180, now + 0.22);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.07, now + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.28);
  }

  /** Zırhlı cam fanus kristal mühür kapanma tınısı (Slayt 3 Adım 2) */
  public glassSeal(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    for (const freq of [1567.98, 2349.32]) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.075, now + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.44);
    }
  }

  /** Elektrik anahtarı / ampul tık sesi (Bitwise ve bayraklar) */
  public switchClick(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(1400, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.025);
    g.gain.setValueAtTime(0.06, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.035);
  }

  /** Eğrisel sinyal akışı yükselme sesi */
  public signalSweep(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(1180, now + 0.24);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.08, now + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.28);
  }

  /** Kısa kibrit çakma cızırtısı (fşşş!) */
  public matchStrike(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const dur = 0.24;
    const noise = ctx.createBufferSource();
    noise.buffer = this.createNoiseBuffer(ctx, dur, 1.4);

    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(2200, now);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.14, now + 0.025);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);

    noise.connect(filter);
    filter.connect(g);
    g.connect(ctx.destination);
    noise.start(now);
  }

  /** Yumuşak duman üfleme sesi (pfff) */
  public smokePuff(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const dur = 0.38;
    const noise = ctx.createBufferSource();
    noise.buffer = this.createNoiseBuffer(ctx, dur, 1.8);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(950, now);
    filter.frequency.exponentialRampToValueAtTime(320, now + dur);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.09, now + 0.06);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);

    noise.connect(filter);
    filter.connect(g);
    g.connect(ctx.destination);
    noise.start(now);
  }

  /** Ağır çelik sayaç paneli oturma sesi (Slayt 8 Adım 2) */
  public heavyThud(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(145, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.18);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.2, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  /** Tiyatro final selamı sıcak akor parıltısı (Slayt 10 Adım 2) */
  public finaleChime(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 - E5 - G5 - C6 arpej
    notes.forEach((freq, idx) => {
      const t = now + idx * 0.07;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.085, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.75);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.78);
    });
  }

  /** Yumuşak geçersiz durum / kilitli uyarı tonu */
  public errorBuzz(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(185, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.16);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.08, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  /** Çok kısık slayt/kağıt kayma geçiş sesi */
  public pageSlide(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const dur = 0.11;
    const noise = ctx.createBufferSource();
    noise.buffer = this.createNoiseBuffer(ctx, dur, 2.4);

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1100, now);
    filter.Q.setValueAtTime(1.2, now);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.045, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);

    noise.connect(filter);
    filter.connect(g);
    g.connect(ctx.destination);
    noise.start(now);
  }

  public play(effect: SoundEffectName): void {
    switch (effect) {
      case 'ding':
        this.ding();
        break;
      case 'lock':
        this.lock();
        break;
      case 'unlock':
        this.unlock();
        break;
      case 'deadlock':
        this.deadlock();
        break;
      case 'pop':
        this.pop();
        break;
      case 'flip':
        this.flip();
        break;
      case 'woodDrop':
        this.woodDrop();
        break;
      case 'snatchWhoosh':
        this.snatchWhoosh();
        break;
      case 'iceCrackle':
        this.iceCrackle();
        break;
      case 'glassLift':
        this.glassLift();
        break;
      case 'glassSeal':
        this.glassSeal();
        break;
      case 'switchClick':
        this.switchClick();
        break;
      case 'signalSweep':
        this.signalSweep();
        break;
      case 'matchStrike':
        this.matchStrike();
        break;
      case 'smokePuff':
        this.smokePuff();
        break;
      case 'heavyThud':
        this.heavyThud();
        break;
      case 'splitFlap':
        this.splitFlap();
        break;
      case 'finaleChime':
        this.finaleChime();
        break;
      case 'errorBuzz':
        this.errorBuzz();
        break;
      case 'pageSlide':
        this.pageSlide();
        break;
    }
  }
}

export const soundEngine = new WebAudioSoundEngine();

/**
 * Slayt ve adım geçişlerine karşılık gelen ses efektini çalar.
 * Özellik #7 aktifken tüm sahne/dekor/aksiyon sesleri zengin katmanlı çalar.
 */
export function playStepSound(slideIndex: number, stepIndex: number): void {
  const rich = isFeatureEnabled(7);

  if (slideIndex === 1 && rich) {
    soundEngine.switchClick();
  } else if (slideIndex === 2 && stepIndex === 0 && rich) {
    soundEngine.woodDrop(2);
  } else if (slideIndex === 2 && stepIndex === 1 && rich) {
    soundEngine.signalSweep();
  } else if (slideIndex === 3 && stepIndex === 1 && rich) {
    soundEngine.glassLift();
  } else if (slideIndex === 3 && stepIndex === 2 && rich) {
    soundEngine.glassSeal();
  } else if (slideIndex === 4 && stepIndex === 1) {
    soundEngine.ding();
    if (rich) window.setTimeout(() => soundEngine.woodDrop(2), 140);
  } else if (slideIndex === 5 && stepIndex === 1) {
    if (rich) {
      soundEngine.snatchWhoosh();
    } else {
      soundEngine.lock();
    }
  } else if (slideIndex === 5 && stepIndex === 2) {
    soundEngine.deadlock();
    if (rich) soundEngine.iceCrackle();
  } else if (slideIndex === 6 && stepIndex === 1 && rich) {
    soundEngine.switchClick();
  } else if (slideIndex === 6 && stepIndex === 2) {
    soundEngine.ding();
  } else if (slideIndex === 7 && stepIndex === 0) {
    if (rich) {
      soundEngine.switchClick();
    } else {
      soundEngine.flip();
    }
  } else if (slideIndex === 7 && stepIndex === 1) {
    soundEngine.lock();
  } else if (slideIndex === 7 && stepIndex === 2) {
    if (rich) {
      soundEngine.signalSweep();
      window.setTimeout(() => soundEngine.ding(), 160);
      window.setTimeout(() => soundEngine.unlock(), 280);
    } else {
      soundEngine.ding();
    }
  } else if (slideIndex === 7 && stepIndex === 3) {
    if (rich) {
      soundEngine.matchStrike();
      window.setTimeout(() => soundEngine.smokePuff(), 210);
      window.setTimeout(() => soundEngine.ding(), 340);
    } else {
      soundEngine.ding();
    }
  } else if (slideIndex === 8 && stepIndex === 0 && rich) {
    soundEngine.woodDrop(3);
  } else if (slideIndex === 8 && stepIndex === 1) {
    soundEngine.pop();
  } else if (slideIndex === 8 && stepIndex === 2 && rich) {
    soundEngine.heavyThud();
  } else if (slideIndex === 9 && stepIndex === 0) {
    soundEngine.lock();
  } else if (slideIndex === 9 && stepIndex === 1) {
    if (rich) {
      soundEngine.splitFlap();
      window.setTimeout(() => soundEngine.signalSweep(), 140);
      window.setTimeout(() => soundEngine.ding(), 270);
      window.setTimeout(() => soundEngine.unlock(), 380);
    } else {
      soundEngine.flip();
      window.setTimeout(() => soundEngine.ding(), 130);
    }
  } else if (slideIndex === 9 && stepIndex === 2) {
    if (rich) {
      soundEngine.splitFlap();
      window.setTimeout(() => soundEngine.unlock(), 170);
    } else {
      soundEngine.flip();
    }
  } else if (slideIndex === 10 && stepIndex === 2) {
    if (rich) {
      soundEngine.finaleChime();
    } else {
      soundEngine.ding();
    }
  } else if (slideIndex >= 11 && slideIndex <= 13) {
    if (stepIndex === 0) {
      if (rich) soundEngine.switchClick();
    } else if (slideIndex === 11) {
      if (rich) {
        soundEngine.signalSweep();
        window.setTimeout(() => soundEngine.ding(), 150);
        window.setTimeout(() => soundEngine.matchStrike(), 260);
        window.setTimeout(() => soundEngine.smokePuff(), 420);
      } else {
        soundEngine.ding();
      }
    } else if (slideIndex === 12) {
      soundEngine.deadlock();
      if (rich) soundEngine.errorBuzz();
    } else if (slideIndex === 13) {
      if (rich) {
        soundEngine.glassSeal();
        window.setTimeout(() => soundEngine.finaleChime(), 160);
      } else {
        soundEngine.ding();
      }
    }
  }
}
