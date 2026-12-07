export type AmbientTrackId = 'off' | 'piano' | 'rain' | 'focus';
export type SfxType = 'click' | 'success' | 'error' | 'chime' | 'magic';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private ambientGain: GainNode | null = null;
  private activeTrack: AmbientTrackId = 'off';
  private volume = 0.35;
  private intervalId: number | null = null;
  private activeNodes: AudioNode[] = [];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public playSfx(type: SfxType): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    const playTone = (
      freq: number,
      startOffset: number,
      duration: number,
      gainPeak: number,
      oscType: OscillatorType = 'sine'
    ) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = oscType;
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(0.0001, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(gainPeak, now + startOffset + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + duration + 0.02);
    };

    switch (type) {
      case 'click':
        playTone(540, 0, 0.07, 0.045, 'triangle');
        break;
      case 'success':
        playTone(523.25, 0, 0.16, 0.06, 'sine');
        playTone(659.25, 0.08, 0.22, 0.06, 'sine');
        break;
      case 'error':
        playTone(260, 0, 0.14, 0.05, 'triangle');
        playTone(210, 0.09, 0.18, 0.05, 'triangle');
        break;
      case 'chime':
        playTone(659.25, 0, 0.18, 0.05, 'sine');
        playTone(783.99, 0.07, 0.25, 0.05, 'sine');
        break;
      case 'magic':
        playTone(523.25, 0, 0.22, 0.06, 'sine');
        playTone(659.25, 0.08, 0.25, 0.06, 'sine');
        playTone(783.99, 0.16, 0.3, 0.06, 'sine');
        playTone(1046.5, 0.24, 0.45, 0.07, 'sine');
        break;
    }
  }

  public setVolume(vol: number): void {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.ambientGain && this.ctx) {
      this.ambientGain.gain.setTargetAtTime(this.volume * 0.28, this.ctx.currentTime, 0.1);
    }
  }

  public stopAmbient(): void {
    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
    for (const node of this.activeNodes) {
      try {
        if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
          (node as OscillatorNode).stop();
        }
        node.disconnect();
      } catch {
        // Ignore stopped node errors
      }
    }
    this.activeNodes = [];
    if (this.ambientGain) {
      try {
        this.ambientGain.disconnect();
      } catch {
        // Ignore
      }
      this.ambientGain = null;
    }
    this.activeTrack = 'off';
  }

  public startAmbient(track: AmbientTrackId): void {
    if (track === 'off') {
      this.stopAmbient();
      return;
    }
    if (this.activeTrack === track) return;

    this.stopAmbient();
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.activeTrack = track;
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(this.volume * 0.28, ctx.currentTime);
    masterGain.connect(ctx.destination);
    this.ambientGain = masterGain;

    if (track === 'piano') {
      // Gentle pentatonic felt-piano arpeggio + warm pad
      const scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33];
      let step = 0;

      const triggerNote = () => {
        if (!this.ctx || !this.ambientGain || this.activeTrack !== 'piano') return;
        const now = this.ctx.currentTime;
        const freq = scale[(step * 2 + (step % 3)) % scale.length];
        step += 1;

        const osc = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const env = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(950, now);

        env.gain.setValueAtTime(0.0001, now);
        env.gain.exponentialRampToValueAtTime(0.35, now + 0.04);
        env.gain.exponentialRampToValueAtTime(0.0001, now + 2.1);

        osc.connect(filter);
        filter.connect(env);
        env.connect(this.ambientGain);

        osc.start(now);
        osc.stop(now + 2.2);
      };

      triggerNote();
      this.intervalId = window.setInterval(triggerNote, 1350);
    } else if (track === 'rain') {
      // Filtered soft rain ambience
      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99765 * b0 + white * 0.099046;
        b1 = 0.963 * b1 + white * 0.2965164;
        b2 = 0.57 * b2 + white * 1.0526913;
        output[i] = (b0 + b1 + b2 + white * 0.1848) * 0.08;
      }

      const source = ctx.createBufferSource();
      source.buffer = noiseBuffer;
      source.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(750, ctx.currentTime);

      source.connect(filter);
      filter.connect(masterGain);
      source.start();

      this.activeNodes.push(source, filter);
    } else if (track === 'focus') {
      // Warm harmonic alpha-focus drone (C4 + G4 + gentle modulation)
      const freqs = [130.81, 196.0, 261.63];
      for (const f of freqs) {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, ctx.currentTime);
        oscGain.gain.setValueAtTime(0.18, ctx.currentTime);
        osc.connect(oscGain);
        oscGain.connect(masterGain);
        osc.start();
        this.activeNodes.push(osc, oscGain);
      }
    }
  }
}

export const soundEngine = new SoundEngine();
