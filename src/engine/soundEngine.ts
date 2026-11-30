/**
 * Web Audio API hafif ses efektleri sentezleyicisi (Harici .mp3/.wav dosyası YOKTUR).
 * Efektler:
 * - ding(): Pirinç otel zili (Agent servisi, Smoker uyandırma)
 * - lock(): Metalik kilit tıkı (Mutex kilidi kapanma/açılma)
 * - deadlock(): Kısa dramatik düşük frekanslı donma tonu (Slayt 5 Adım 2)
 * - pop(): Ampul kısa devre patlaması (Slayt 8 Adım 1 Kaos)
 * - flip(): Mekanik skor tablosu kart çevirme tıkı (Slayt 9 Scoreboard)
 */

export type SoundEffectName = 'ding' | 'lock' | 'deadlock' | 'pop' | 'flip';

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
      { freq: 1318.5, gain: 0.14, decay: 0.75 }, // E6
      { freq: 2637.0, gain: 0.07, decay: 0.5 },  // E7
      { freq: 3951.1, gain: 0.035, decay: 0.32 }, // B7 parlaklık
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

  /** Metalik Mutex asma kilit tıkı */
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

  /** Kısa dramatik düşük frekanslı Deadlock #6 donma tonu */
  public deadlock(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // Alçalan koyu bas/triton çifti
    const freqs = [196.0, 138.59]; // G3 + C#3 (tritone gerilimi)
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

  /** Ampul kısa devre kıvılcım patlaması (Slayt 8 Kaos) */
  public pop(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const duration = 0.22;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      const env = Math.pow(1 - i / bufferSize, 2.2);
      data[i] = (Math.random() * 2 - 1) * env;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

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

    // Kısa elektrik cızırtısı darbesi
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

  /** Mekanik skor tablosu (Split-Flap) kart çevirme tıkı */
  public flip(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const bufferSize = Math.floor(ctx.sampleRate * 0.055);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 3.2);
    }

    const snap = ctx.createBufferSource();
    snap.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(980, now);
    filter.Q.setValueAtTime(2.0, now);

    const gainNode = ctx.createGain();
    gainNode.gain.setValueAtTime(0.24, now);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.055);

    snap.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);
    snap.start(now);
  }

  public play(effect: SoundEffectName): void {
    switch (effect) {
      case 'ding':
        this.ding();
        break;
      case 'lock':
        this.lock();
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
    }
  }
}

export const soundEngine = new WebAudioSoundEngine();

/**
 * Slayt ve adım geçişlerine karşılık gelen ses efektini çalar.
 */
export function playStepSound(slideIndex: number, stepIndex: number): void {
  if (slideIndex === 4 && stepIndex === 1) {
    soundEngine.ding();
  } else if (slideIndex === 5 && stepIndex === 1) {
    soundEngine.lock();
  } else if (slideIndex === 5 && stepIndex === 2) {
    soundEngine.deadlock();
  } else if (slideIndex === 6 && stepIndex === 2) {
    soundEngine.ding();
  } else if (slideIndex === 7 && stepIndex === 0) {
    soundEngine.lock();
  } else if (slideIndex === 7 && stepIndex === 1) {
    soundEngine.ding();
  } else if (slideIndex === 7 && stepIndex === 2) {
    soundEngine.ding();
  } else if (slideIndex === 8 && stepIndex === 1) {
    soundEngine.pop();
  } else if (slideIndex === 9 && stepIndex === 0) {
    soundEngine.lock();
  } else if (slideIndex === 9 && stepIndex === 1) {
    soundEngine.flip();
    window.setTimeout(() => soundEngine.ding(), 130);
  } else if (slideIndex === 9 && stepIndex === 2) {
    soundEngine.flip();
  } else if (slideIndex === 10 && stepIndex === 2) {
    soundEngine.ding();
  }
}
