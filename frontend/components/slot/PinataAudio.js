'use client';

/**
 * Pure Web Audio API Synthesizer Engine for Piñata Wins Slot Game
 * 
 * 100% Original Digital Casino Audio - ZERO Human Voice, ZERO Microphone Noise.
 * Implements studio-grade digital synthesis for:
 * - Mechanical reel spinning ratchets & flutter
 * - Snappy reel brake stops & mechanical lock
 * - Sparkling Mexican fiesta marimba & bell win chimes
 * - Triumphant polyphonic brass fanfare for 15 Free Spins
 * - Grand Big Win orchestral fanfare & rapid gold coin fountain cascade
 * - Fast coin roll-up tally & jackpot register chime for Collect
 * - Synthesized Latin fiesta percussion ambient groove (shakers + bassline)
 */

class PinataAudioController {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.bgTimer = null;
    this.bgStep = 0;
    this.bgGain = null;
    this.noiseBuffer = null;
  }

  init() {
    if (typeof window === 'undefined') return;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this._generateNoiseBuffer();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  // Pre-generate 1-second white noise buffer for realistic shakers & mechanical clicks
  _generateNoiseBuffer() {
    if (!this.ctx) return;
    try {
      const bufferSize = this.ctx.sampleRate;
      this.noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
    } catch (e) {}
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.muted) {
      this.stopBgMusic();
    } else {
      this.playBgMusic();
    }
    return this.muted;
  }

  // Helper: Create a chime/bell tone with harmonic overtones
  _createBellTone(freq, time, duration = 0.35, gainVal = 0.18) {
    if (!this.ctx) return;
    try {
      // Fundamental sine
      const osc1 = this.ctx.createOscillator();
      const gain1 = this.ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq, time);

      gain1.gain.setValueAtTime(0, time);
      gain1.gain.linearRampToValueAtTime(gainVal, time + 0.015);
      gain1.gain.exponentialRampToValueAtTime(0.001, time + duration);

      osc1.connect(gain1);
      gain1.connect(this.ctx.destination);
      osc1.start(time);
      osc1.stop(time + duration);

      // Shimmering 2nd harmonic
      const osc2 = this.ctx.createOscillator();
      const gain2 = this.ctx.createGain();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 2.01, time);

      gain2.gain.setValueAtTime(0, time);
      gain2.gain.linearRampToValueAtTime(gainVal * 0.35, time + 0.01);
      gain2.gain.exponentialRampToValueAtTime(0.001, time + duration * 0.7);

      osc2.connect(gain2);
      gain2.connect(this.ctx.destination);
      osc2.start(time);
      osc2.stop(time + duration * 0.7);
    } catch (e) {}
  }

  // Helper: Play a metallic coin ping (for coin fountain & tally)
  _createCoinPing(freq, time, gainVal = 0.12) {
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, time);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.85, time + 0.08);

      gain.gain.setValueAtTime(gainVal, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.09);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(time);
      osc.stop(time + 0.1);
    } catch (e) {}
  }

  // Helper: Brass synth voice for celebratory fanfares
  _createBrassVoice(freq, time, duration = 0.35, volume = 0.15) {
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, time);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(freq * 1.5, time);
      filter.frequency.linearRampToValueAtTime(freq * 4.2, time + 0.08);
      filter.frequency.exponentialRampToValueAtTime(freq * 2.0, time + duration);

      gain.gain.setValueAtTime(0, time);
      gain.gain.linearRampToValueAtTime(volume, time + 0.04);
      gain.gain.setValueAtTime(volume * 0.85, time + duration * 0.7);
      gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(time);
      osc.stop(time + duration);
    } catch (e) {}
  }

  /**
   * 1. REEL SPIN SOUND
   * Rapid mechanical reel fluttering ratchet clicks simulating physical slot reels spinning.
   */
  playSpin() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const clicks = 10;
      const stepTime = 0.055;

      for (let i = 0; i < clicks; i++) {
        const clickTime = now + i * stepTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        const startFreq = 340 + (i % 3) * 60;
        osc.frequency.setValueAtTime(startFreq, clickTime);
        osc.frequency.exponentialRampToValueAtTime(110, clickTime + 0.035);

        gain.gain.setValueAtTime(0.12, clickTime);
        gain.gain.exponentialRampToValueAtTime(0.001, clickTime + 0.035);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(clickTime);
        osc.stop(clickTime + 0.04);
      }

      // Smooth spinning whoosh sound
      if (this.noiseBuffer) {
        const noiseSource = this.ctx.createBufferSource();
        noiseSource.buffer = this.noiseBuffer;
        const filter = this.ctx.createBiquadFilter();
        const noiseGain = this.ctx.createGain();

        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(450, now);
        filter.frequency.linearRampToValueAtTime(750, now + 0.25);
        filter.frequency.linearRampToValueAtTime(400, now + 0.55);
        filter.Q.setValueAtTime(2.0, now);

        noiseGain.gain.setValueAtTime(0, now);
        noiseGain.gain.linearRampToValueAtTime(0.07, now + 0.1);
        noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

        noiseSource.connect(filter);
        filter.connect(noiseGain);
        noiseGain.connect(this.ctx.destination);

        noiseSource.start(now);
        noiseSource.stop(now + 0.6);
      }
    } catch (e) {}
  }

  /**
   * 2. REEL STOP SOUND
   * Crisp snappy mechanical brake stop clack + resonant lock chime.
   */
  playStop() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;

      // Mechanical brake impact thud
      const thudOsc = this.ctx.createOscillator();
      const thudGain = this.ctx.createGain();
      thudOsc.type = 'sine';
      thudOsc.frequency.setValueAtTime(220, now);
      thudOsc.frequency.exponentialRampToValueAtTime(55, now + 0.07);

      thudGain.gain.setValueAtTime(0.24, now);
      thudGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

      thudOsc.connect(thudGain);
      thudGain.connect(this.ctx.destination);
      thudOsc.start(now);
      thudOsc.stop(now + 0.08);

      // Snappy metallic pawl engagement
      const pawlOsc = this.ctx.createOscillator();
      const pawlGain = this.ctx.createGain();
      pawlOsc.type = 'square';
      pawlOsc.frequency.setValueAtTime(580, now + 0.012);
      pawlOsc.frequency.exponentialRampToValueAtTime(240, now + 0.06);

      pawlGain.gain.setValueAtTime(0.16, now + 0.012);
      pawlGain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);

      pawlOsc.connect(pawlGain);
      pawlGain.connect(this.ctx.destination);
      pawlOsc.start(now + 0.012);
      pawlOsc.stop(now + 0.07);

      // High lock chime ping
      this._createCoinPing(1350, now + 0.015, 0.1);
    } catch (e) {}
  }

  /**
   * 3. NORMAL LINE WIN SOUND
   * Sparkling Mexican fiesta marimba & bell arpeggio (No human voice).
   */
  playWin() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      // Vibrant fiesta pentatonic arpeggio: G5, B5, D6, G6, B6
      const notes = [783.99, 987.77, 1174.66, 1567.98, 1975.53];
      const spacing = 0.085;

      notes.forEach((freq, i) => {
        const time = now + i * spacing;
        this._createBellTone(freq, time, 0.32, 0.16);
      });
    } catch (e) {}
  }

  /**
   * 4. 15 FREE SPINS FANFARE
   * Replaces human voice "15 Free Spins" with original digital celebratory fanfare:
   * Polyphonic Mexican fiesta brass chords + sparkling golden bells cascade.
   */
  playFreeSpinsIntro() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;

      // Chord 1 (0.0s): D Major fanfare flourish (D4, F#4, A4)
      this._createBrassVoice(293.66, now + 0.00, 0.22, 0.14);
      this._createBrassVoice(369.99, now + 0.00, 0.22, 0.14);
      this._createBrassVoice(440.00, now + 0.00, 0.22, 0.14);

      // Chord 2 (0.22s): G Major flourish (G4, B4, D5)
      this._createBrassVoice(392.00, now + 0.22, 0.22, 0.15);
      this._createBrassVoice(493.88, now + 0.22, 0.22, 0.15);
      this._createBrassVoice(587.33, now + 0.22, 0.22, 0.15);

      // Chord 3 (0.44s): A Major flourish (A4, C#5, E5)
      this._createBrassVoice(440.00, now + 0.44, 0.24, 0.16);
      this._createBrassVoice(554.37, now + 0.44, 0.24, 0.16);
      this._createBrassVoice(659.25, now + 0.44, 0.24, 0.16);

      // Grand Climax Chord (0.68s): Grand sustained D Major (D5, F#5, A5, D6)
      const climaxTime = now + 0.68;
      this._createBrassVoice(587.33, climaxTime, 1.4, 0.18);
      this._createBrassVoice(739.99, climaxTime, 1.4, 0.18);
      this._createBrassVoice(880.00, climaxTime, 1.4, 0.18);
      this._createBrassVoice(1174.66, climaxTime, 1.4, 0.20);

      // Sparkling golden bell glissando cascading downward
      const bells = [2349.32, 1975.53, 1760.00, 1479.98, 1174.66, 987.77, 880.00];
      bells.forEach((freq, idx) => {
        this._createBellTone(freq, climaxTime + 0.15 + idx * 0.07, 0.4, 0.14);
      });
    } catch (e) {}
  }

  /**
   * 5. BIG WIN CASINO CELEBRATION
   * Replaces human voice with original casino Big Win audio:
   * Grand orchestral impact + Triumphant brass fanfare + Raining gold coin cascade fountain!
   */
  playBigWinVoice() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;

      // Deep sub-bass celebration impact boom
      const boomOsc = this.ctx.createOscillator();
      const boomGain = this.ctx.createGain();
      boomOsc.type = 'sine';
      boomOsc.frequency.setValueAtTime(140, now);
      boomOsc.frequency.exponentialRampToValueAtTime(32, now + 0.5);

      boomGain.gain.setValueAtTime(0.35, now);
      boomGain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);

      boomOsc.connect(boomGain);
      boomGain.connect(this.ctx.destination);
      boomOsc.start(now);
      boomOsc.stop(now + 0.55);

      // Triumphant Big Win Brass Fanfare
      const fanfareChords = [
        { time: 0.05, notes: [392.00, 493.88, 587.33], dur: 0.28 }, // G
        { time: 0.35, notes: [440.00, 554.37, 659.25], dur: 0.28 }, // A
        { time: 0.65, notes: [523.25, 659.25, 783.99], dur: 0.32 }, // C
        { time: 1.00, notes: [587.33, 739.99, 880.00, 1174.66], dur: 1.6 } // High D
      ];

      fanfareChords.forEach(chord => {
        chord.notes.forEach(note => {
          this._createBrassVoice(note, now + chord.time, chord.dur, 0.16);
        });
      });

      // Gold Coin Cascade Fountain: 24 rapid metallic coin pings simulating raining gold
      const coinCount = 24;
      for (let c = 0; c < coinCount; c++) {
        const coinTime = now + 0.35 + c * 0.065 + (Math.random() * 0.02 - 0.01);
        const coinFreq = 2200 + Math.random() * 1800; // 2200Hz - 4000Hz metallic pings
        this._createCoinPing(coinFreq, coinTime, 0.11);
      }
    } catch (e) {}
  }

  /**
   * 6. COLLECT WIN TALLY
   * Replaces human voice with authentic casino tally:
   * Fast rising coin roll-up counter + Cash register jackpot chime ("DING!").
   */
  playCollectVoice() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;

      // Fast rising chromatic coin tally roll-up
      const steps = 14;
      for (let s = 0; s < steps; s++) {
        const t = now + s * 0.045;
        const freq = 880 * Math.pow(1.05946, s); // Ascending chromatic scale
        this._createCoinPing(freq, t, 0.09);
      }

      // Final jackpot register bell ("DING!") at 2093 Hz (C7) with long shimmer decay
      const finalTime = now + steps * 0.045 + 0.05;
      this._createBellTone(2093.00, finalTime, 1.2, 0.25);
      this._createBellTone(4186.01, finalTime, 0.6, 0.08); // Ultra high sparkle
    } catch (e) {}
  }

  /**
   * 7. BACKGROUND AMBIENT FIESTA GROOVE
   * Pure synthesized Latin fiesta percussion (maracas shakers + upbeat syncopated bass).
   * 100% digital, zero human voice, zero microphone noise.
   */
  playBgMusic() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    if (this.bgTimer) return; // Already playing

    this.bgStep = 0;
    const bpm = 124;
    const intervalMs = (60 / bpm / 2) * 1000; // 8th note tick (~242ms)

    this.bgTimer = setInterval(() => {
      if (this.muted || !this.ctx) return;
      try {
        const now = this.ctx.currentTime;
        const step = this.bgStep % 8;

        // 1. Synthesized Maracas Shaker: filtered noise burst on 8th notes
        if (this.noiseBuffer) {
          const noiseSource = this.ctx.createBufferSource();
          noiseSource.buffer = this.noiseBuffer;
          const filter = this.ctx.createBiquadFilter();
          const gain = this.ctx.createGain();

          filter.type = 'highpass';
          filter.frequency.setValueAtTime(5500, now);

          // Accent on steps 2, 4, 6
          const isAccent = (step === 2 || step === 6);
          const vol = isAccent ? 0.04 : 0.02;

          gain.gain.setValueAtTime(vol, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + (isAccent ? 0.06 : 0.04));

          noiseSource.connect(filter);
          filter.connect(gain);
          gain.connect(this.ctx.destination);

          noiseSource.start(now);
          noiseSource.stop(now + 0.07);
        }

        // 2. Gentle Latin syncopated bassline (steps 0, 3, 4, 6)
        if (step === 0 || step === 3 || step === 4 || step === 6) {
          const bassOsc = this.ctx.createOscillator();
          const bassGain = this.ctx.createGain();
          bassOsc.type = 'triangle';

          // D - A bass line
          const freq = (step === 0 || step === 4) ? 146.83 : 110.00; // D3 / A2
          bassOsc.frequency.setValueAtTime(freq, now);

          bassGain.gain.setValueAtTime(0.06, now);
          bassGain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

          bassOsc.connect(bassGain);
          bassGain.connect(this.ctx.destination);
          bassOsc.start(now);
          bassOsc.stop(now + 0.18);
        }

        this.bgStep++;
      } catch (e) {}
    }, intervalMs);
  }

  stopBgMusic() {
    if (this.bgTimer) {
      clearInterval(this.bgTimer);
      this.bgTimer = null;
    }
  }
}

export const pinataAudio = new PinataAudioController();
