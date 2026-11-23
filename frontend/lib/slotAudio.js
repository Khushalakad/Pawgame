/**
 * Web Audio API synthesizer for SPIN ROYALE casino slot sounds.
 * Generates arcade reel spins, clicks, stops, win dings, and jackpot fanfare with zero external audio files.
 */

class SlotAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  playSpinClick() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(120, this.ctx.currentTime + 0.05);

      gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.05);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.05);
    } catch (e) {}
  }

  playReelStop(reelIndex = 0) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const freqs = [380, 480, 580];
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(freqs[reelIndex] || 440, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(200, this.ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.18, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.08);
    } catch (e) {}
  }

  playWinSound(multiplier = 1) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const notes = multiplier >= 50 ? [523, 659, 784, 1046, 1318] : [523, 659, 784];

      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.1);

        gain.gain.setValueAtTime(0, now + idx * 0.1);
        gain.gain.linearRampToValueAtTime(0.2, now + idx * 0.1 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.1 + 0.35);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.1);
        osc.stop(now + idx * 0.1 + 0.4);
      });
    } catch (e) {}
  }

  /**
   * Synthesize a powerful, majestic Royal Lion Roar using Web Audio API
   * Multi-layered: Pounce impact thud + guttural LFO-modulated throat growl + resonant breath noise
   */
  playLionRoar(multiplier = 1) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const duration = multiplier >= 20 ? 2.2 : 1.8;

      // 1. Pounce Impact: Low-frequency bass landing thud
      const thudOsc = this.ctx.createOscillator();
      const thudGain = this.ctx.createGain();
      thudOsc.type = 'sine';
      thudOsc.frequency.setValueAtTime(150, now);
      thudOsc.frequency.exponentialRampToValueAtTime(35, now + 0.22);
      thudGain.gain.setValueAtTime(0.45, now);
      thudGain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      thudOsc.connect(thudGain);
      thudGain.connect(this.ctx.destination);
      thudOsc.start(now);
      thudOsc.stop(now + 0.25);

      // 2. Lion Vocal Cord Shudder & Resonant Roar
      const roarOsc = this.ctx.createOscillator();
      const roarGain = this.ctx.createGain();
      const roarFilter = this.ctx.createBiquadFilter();

      // Low-frequency oscillator simulating vocal cord growl flutter
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.setValueAtTime(26, now);
      lfoGain.gain.setValueAtTime(32, now);
      lfo.connect(roarOsc.frequency);

      roarOsc.type = 'sawtooth';
      roarOsc.frequency.setValueAtTime(70, now);
      roarOsc.frequency.linearRampToValueAtTime(130, now + 0.45);
      roarOsc.frequency.linearRampToValueAtTime(95, now + 1.1);
      roarOsc.frequency.exponentialRampToValueAtTime(45, now + duration);

      roarFilter.type = 'bandpass';
      roarFilter.Q.setValueAtTime(3.2, now);
      roarFilter.frequency.setValueAtTime(220, now);
      roarFilter.frequency.linearRampToValueAtTime(620, now + 0.45);
      roarFilter.frequency.linearRampToValueAtTime(420, now + 1.1);
      roarFilter.frequency.exponentialRampToValueAtTime(150, now + duration);

      roarGain.gain.setValueAtTime(0.02, now);
      roarGain.gain.linearRampToValueAtTime(0.38, now + 0.35);
      roarGain.gain.setValueAtTime(0.38, now + 0.95);
      roarGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      roarOsc.connect(roarFilter);
      roarFilter.connect(roarGain);
      roarGain.connect(this.ctx.destination);

      lfo.start(now);
      lfo.stop(now + duration);
      roarOsc.start(now);
      roarOsc.stop(now + duration);

      // 3. Breathy Ferocious Air & Mouth Opening Resonance
      const bufferSize = Math.floor(this.ctx.sampleRate * duration);
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + 0.025 * white) / 1.025;
        lastOut = output[i];
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = noiseBuffer;

      const noiseFilter = this.ctx.createBiquadFilter();
      noiseFilter.type = 'bandpass';
      noiseFilter.Q.setValueAtTime(2.2, now);
      noiseFilter.frequency.setValueAtTime(380, now);
      noiseFilter.frequency.linearRampToValueAtTime(900, now + 0.5);
      noiseFilter.frequency.exponentialRampToValueAtTime(220, now + duration);

      const noiseGain = this.ctx.createGain();
      noiseGain.gain.setValueAtTime(0.01, now);
      noiseGain.gain.linearRampToValueAtTime(0.28, now + 0.4);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      noise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(this.ctx.destination);

      noise.start(now);
      noise.stop(now + duration);
    } catch (e) {
      console.warn('Audio lion roar error:', e);
    }
  }
}

export const slotAudio = new SlotAudio();
