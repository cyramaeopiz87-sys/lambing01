// Web Audio API cozy ambient music & sound effects (no external audio files needed)

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.musicPlaying = false;
    this.musicInterval = null;
    this.stepIndex = 0;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setMuted(mute) {
    this.muted = mute;
    if (mute && this.musicInterval) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
      this.musicPlaying = false;
    } else if (!mute && !this.musicPlaying && this.ctx) {
      this.startAmbientMusic();
    }
  }

  playTone(freq, duration = 0.4, type = 'sine', volume = 0.08, delay = 0) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  startAmbientMusic() {
    if (this.muted || this.musicPlaying) return;
    this.init();
    if (!this.ctx) return;

    this.musicPlaying = true;
    // Gentle pentatonic notes (C5, D5, E5, G5, A5, C6)
    const notes = [523.25, 587.33, 659.25, 783.99, 880.0, 659.25, 587.33, 523.25];

    const playNext = () => {
      if (this.muted) return;
      const freq = notes[this.stepIndex % notes.length];
      this.playTone(freq, 1.4, 'sine', 0.035);
      if (this.stepIndex % 4 === 0) {
        this.playTone(freq / 2, 2.0, 'triangle', 0.025);
      }
      this.stepIndex += 1;
    };

    playNext();
    this.musicInterval = setInterval(playNext, 1200);
  }

  playEnvelopeOpen() {
    this.playTone(440, 0.25, 'triangle', 0.07, 0);
    this.playTone(554.37, 0.3, 'triangle', 0.07, 0.08);
    this.playTone(659.25, 0.4, 'sine', 0.08, 0.16);
  }

  playBloom() {
    this.playTone(523.25, 0.3, 'sine', 0.07, 0);
    this.playTone(659.25, 0.35, 'sine', 0.07, 0.07);
    this.playTone(783.99, 0.45, 'sine', 0.08, 0.14);
  }

  playSparkle() {
    this.playTone(880, 0.18, 'sine', 0.05, 0);
    this.playTone(1046.5, 0.22, 'sine', 0.05, 0.06);
  }

  playTokenCollect() {
    this.playTone(587.33, 0.2, 'triangle', 0.08, 0);
    this.playTone(783.99, 0.25, 'triangle', 0.08, 0.09);
    this.playTone(1046.5, 0.45, 'sine', 0.09, 0.18);
  }

  playBoxOpen() {
    this.playTone(392.0, 0.2, 'sine', 0.07, 0);
    this.playTone(523.25, 0.25, 'sine', 0.07, 0.08);
    this.playTone(659.25, 0.3, 'sine', 0.08, 0.16);
    this.playTone(783.99, 0.4, 'sine', 0.08, 0.24);
  }

  playQuestComplete() {
    const chord = [523.25, 659.25, 783.99, 1046.5];
    chord.forEach((n, i) => this.playTone(n, 0.8, 'sine', 0.07, i * 0.1));
  }

  playSecretStar() {
    const notes = [659.25, 783.99, 987.77, 1318.51];
    notes.forEach((n, i) => this.playTone(n, 0.9, 'sine', 0.06, i * 0.12));
  }
}

export const soundEngine = new SoundEngine();
