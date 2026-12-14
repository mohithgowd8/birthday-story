/**
 * Soundtrack.js
 * Emotional, evolving procedural Web Audio engine & external audio player.
 * Generates delicate acoustic piano tones, lush atmospheric pads, and warm cinematic
 * chords tuned to each emotional chapter of "Story of Our Memories".
 */

export class Soundtrack {
  constructor() {
    this.audioCtx = null;
    this.isMuted = true;
    this.isPlaying = false;
    this.currentChapterIndex = 0;
    this.masterGain = null;
    this.reverbNode = null;
    this.melodyTimer = null;
    this.padOscillators = [];
    this.volume = 0.55;

    // Chord progressions per chapter (frequencies in Hz)
    // 15 chapters:
    this.themeChords = [
      // 0: Prologue - Story of Our Memories (A minor / Fmaj7 celestial ambient)
      [220.00, 261.63, 329.63, 440.00, 493.88],
      // 1: First Chapter / Loading Memories (A minor nostalgic warmth)
      [220.00, 261.63, 329.63, 392.00, 440.00],
      // 2: Ramachandra College (D major golden afternoon)
      [146.83, 220.00, 277.18, 369.99, 440.00],
      // 3: August 4 - Classroom presentation (Dmaj9 warm nostalgia)
      [146.83, 220.00, 293.66, 369.99, 440.00],
      // 4: The Maths Record - "ha, okay" (G major gentle innocence)
      [196.00, 246.94, 293.66, 392.00, 440.00],
      // 5: Daily Messages - Morning to Night (A major -> E major uplifting)
      [220.00, 277.18, 329.63, 440.00, 554.37],
      // 6: April 1 · 11:48 AM - Phone Call (C# minor intimate, quiet, tender)
      [138.59, 207.65, 277.18, 329.63, 415.30],
      // 7: June 2 - Video Call (B minor reflective nighttime)
      [123.47, 185.00, 220.00, 293.66, 369.99],
      // 8: Trust - "I trust you more than I trust myself" (F# minor / Dmaj7 still, sparse, deep)
      [146.83, 220.00, 293.66, 369.99, 440.00],
      // 9: Our Friendship - Sunset silhouette (E major hopeful, expansive)
      [164.81, 246.94, 329.63, 415.30, 493.88],
      // 10: December 18 - Happy Birthday, Saniya! (D major bright, celebratory)
      [146.83, 220.00, 293.66, 369.99, 587.33],
      // 11: A Little Letter for You - Envelope (A major tender warmth)
      [220.00, 277.18, 329.63, 440.00, 493.88],
      // 12: The Personal Letter - Unfolded paper (C# minor / A major deeply emotional)
      [220.00, 277.18, 329.63, 440.00, 554.37],
      // 13: Story of Our Memories reflections (D major eternal resolution)
      [146.83, 220.00, 293.66, 440.00, 587.33],
      // 14: Mana story inka continue avvali… (A minor / D celestial peace)
      [220.00, 261.63, 329.63, 440.00, 587.33]
    ];

    // Gentle piano melody note pools per chapter
    this.melodyPools = [
      [440.00, 493.88, 554.37, 659.25, 739.99],
      [329.63, 392.00, 440.00, 493.88, 587.33],
      [293.66, 369.99, 440.00, 554.37, 587.33],
      [293.66, 369.99, 440.00, 554.37, 587.33],
      [392.00, 440.00, 493.88, 587.33, 659.25],
      [440.00, 493.88, 554.37, 659.25, 880.00],
      [277.18, 329.63, 415.30, 554.37],
      [293.66, 369.99, 440.00, 587.33],
      [369.99, 440.00, 587.33],
      [329.63, 415.30, 493.88, 659.25, 739.99],
      [293.66, 369.99, 440.00, 587.33, 739.99, 880.00],
      [440.00, 493.88, 554.37, 659.25],
      [329.63, 440.00, 554.37, 659.25],
      [293.66, 440.00, 587.33, 739.99],
      [220.00, 329.63, 440.00, 587.33, 659.25]
    ];
  }

  init() {
    if (this.audioCtx) {
      if (this.audioCtx.state === 'suspended') {
        this.audioCtx.resume();
      }
      return;
    }

    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.audioCtx = new AudioContext();

      // Master output
      this.masterGain = this.audioCtx.createGain();
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume, this.audioCtx.currentTime);

      // Reverb simulation
      this.setupReverb();

      this.masterGain.connect(this.audioCtx.destination);
      this.isPlaying = true;

      // Start ambient pad & melody generator
      this.startAmbientEngine();
      this.scheduleMelodyNotes();
    } catch (e) {
      console.warn('AudioContext not allowed or not supported:', e);
    }
  }

  setupReverb() {
    if (!this.audioCtx) return;
    const sampleRate = this.audioCtx.sampleRate;
    const length = sampleRate * 2.5; // 2.5 second lush decay
    const impulse = this.audioCtx.createBuffer(2, length, sampleRate);
    const left = impulse.getChannelData(0);
    const right = impulse.getChannelData(1);

    for (let i = 0; i < length; i++) {
      const decay = Math.exp(-i / (sampleRate * 0.7));
      left[i] = (Math.random() * 2 - 1) * decay;
      right[i] = (Math.random() * 2 - 1) * decay;
    }

    this.reverbNode = this.audioCtx.createConvolver();
    this.reverbNode.buffer = impulse;

    const wetGain = this.audioCtx.createGain();
    wetGain.gain.setValueAtTime(0.35, this.audioCtx.currentTime);

    this.reverbNode.connect(wetGain);
    wetGain.connect(this.masterGain);
  }

  playPianoNote(freq, velocity = 0.5, duration = 3.2) {
    if (!this.audioCtx || this.isMuted) return;

    const t = this.audioCtx.currentTime;
    const osc1 = this.audioCtx.createOscillator();
    const osc2 = this.audioCtx.createOscillator();
    const noteGain = this.audioCtx.createGain();
    const filter = this.audioCtx.createBiquadFilter();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, t);

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, t);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, t);
    filter.frequency.exponentialRampToValueAtTime(350, t + duration * 0.7);

    noteGain.gain.setValueAtTime(0.0001, t);
    noteGain.gain.linearRampToValueAtTime(velocity * 0.35, t + 0.025);
    noteGain.gain.exponentialRampToValueAtTime(0.00001, t + duration);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(noteGain);

    noteGain.connect(this.masterGain);
    if (this.reverbNode) {
      const wetSend = this.audioCtx.createGain();
      wetSend.gain.setValueAtTime(0.5, t);
      noteGain.connect(wetSend);
      wetSend.connect(this.reverbNode);
    }

    osc1.start(t);
    osc2.start(t);
    osc1.stop(t + duration);
    osc2.stop(t + duration);
  }

  startAmbientEngine() {
    this.updateAtmosphericPad();
  }

  updateAtmosphericPad() {
    if (!this.audioCtx) return;

    const t = this.audioCtx.currentTime;
    this.padOscillators.forEach(({ osc, gain }) => {
      try {
        gain.gain.linearRampToValueAtTime(0.0001, t + 1.5);
        osc.stop(t + 1.6);
      } catch {
        // already stopped
      }
    });
    this.padOscillators = [];

    const chord = this.themeChords[this.currentChapterIndex] || this.themeChords[0];
    const padGainMultiplier = this.currentChapterIndex === 8 ? 0.03 : 0.07;

    chord.forEach((freq, idx) => {
      const padFreq = freq > 400 ? freq / 2 : freq;
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      const filter = this.audioCtx.createBiquadFilter();

      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(padFreq + (Math.random() * 0.4 - 0.2), t);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(this.currentChapterIndex === 10 ? 950 : 600, t);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(padGainMultiplier / (chord.length * 0.7), t + 3.0);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      if (this.reverbNode) {
        const reverbSend = this.audioCtx.createGain();
        reverbSend.gain.setValueAtTime(0.4, t);
        gain.connect(reverbSend);
        reverbSend.connect(this.reverbNode);
      }

      osc.start(t);
      this.padOscillators.push({ osc, gain });
    });
  }

  scheduleMelodyNotes() {
    if (this.melodyTimer) clearTimeout(this.melodyTimer);

    const playNextNote = () => {
      if (this.isPlaying && !this.isMuted) {
        const notes = this.melodyPools[this.currentChapterIndex] || this.melodyPools[0];
        const randomNote = notes[Math.floor(Math.random() * notes.length)];
        const vel = 0.25 + Math.random() * 0.35;
        this.playPianoNote(randomNote, vel, 2.8 + Math.random() * 1.5);
      }

      const nextInterval = 2800 + Math.random() * 3800;
      this.melodyTimer = setTimeout(playNextNote, nextInterval);
    };

    const initialDelay = 1200 + Math.random() * 1000;
    this.melodyTimer = setTimeout(playNextNote, initialDelay);
  }

  setChapter(chapterIndex) {
    this.currentChapterIndex = chapterIndex;
    if (this.audioCtx && this.isPlaying) {
      this.updateAtmosphericPad();
    }
  }

  playChime(freq = 587.33) {
    if (!this.audioCtx || this.isMuted) return;

    const t = this.audioCtx.currentTime;
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.98, t + 1.8);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.25, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.00001, t + 2.0);

    osc.connect(gain);
    gain.connect(this.masterGain);

    if (this.reverbNode) {
      gain.connect(this.reverbNode);
    }

    osc.start(t);
    osc.stop(t + 2.0);
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.masterGain && this.audioCtx) {
      const t = this.audioCtx.currentTime;
      this.masterGain.gain.linearRampToValueAtTime(this.isMuted ? 0 : this.volume, t + 0.2);
    }
    if (!this.isMuted && !this.audioCtx) {
      this.init();
    }
    return this.isMuted;
  }
}
