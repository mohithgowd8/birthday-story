/**
 * main.js
 * Entry point for "Story of Our Memories" — Saniya's Birthday Website.
 * Orchestrates ambient particle physics, cinematic scene transitions, and audio.
 */

import { STORY_CHAPTERS } from './scenes/StoryData.js';
import { Soundtrack } from './audio/Soundtrack.js';
import { UIController } from './ui/UIController.js';
import { LockScreen } from './lock/LockScreen.js';
import { isSessionUnlocked } from './lock/passwordGate.js';

class StoryExperience {
  constructor() {
    this.soundtrack = new Soundtrack();

    // 1. Setup Ambient Particle Canvas (Stardust, Golden Bokeh, Stars)
    this.initAmbientParticles();

    // 2. Setup UI Controller
    this.ui = new UIController(STORY_CHAPTERS, {
      onNavigate: (index) => this.handleNavigation(index),
      onSoundToggle: () => this.soundtrack.toggleMute(),
      onCakeIgnite: () => this.handleCakeIgnite(),
      onEnter: () => this.handleEnter()
    });
  }

  handleEnter() {
    if (!this.soundtrack.isMuted) {
      this.soundtrack.playChime(523.25); // C5 welcome bell
    }
  }

  handleNavigation(index) {
    this.soundtrack.setChapter(index);

    // Subtle audio chime on scene changes
    if (index > 0 && Math.random() > 0.4) {
      const frequencies = [440.00, 523.25, 587.33, 659.25];
      const f = frequencies[index % frequencies.length];
      this.soundtrack.playPianoNote(f, 0.3, 2.5);
    }
  }

  handleCakeIgnite() {
    this.soundtrack.playChime(880.00); // Celebratory chime
  }

  initAmbientParticles() {
    const canvas = document.getElementById('ambient-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }, { passive: true });

    // Create 70 ambient particles (soft twinkling stars + floating golden bokeh fireflies)
    const particleCount = window.innerWidth < 768 ? 38 : 75;
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.8 + 0.6,
        isGolden: Math.random() > 0.4,
        alpha: Math.random() * 0.7 + 0.2,
        speedAlpha: (Math.random() * 0.015 + 0.005) * (Math.random() > 0.5 ? 1 : -1),
        vx: (Math.random() - 0.5) * 0.35,
        vy: -Math.random() * 0.45 - 0.1, // Gentle upward drift
        sinOffset: Math.random() * Math.PI * 2
      });
    }

    let time = 0;
    const renderParticles = () => {
      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      particles.forEach(p => {
        // Drift position
        p.x += p.vx + Math.sin(time + p.sinOffset) * 0.2;
        p.y += p.vy;

        // Twinkle
        p.alpha += p.speedAlpha;
        if (p.alpha > 0.85 || p.alpha < 0.15) {
          p.speedAlpha = -p.speedAlpha;
        }

        // Wrap around boundaries
        if (p.y < -10) p.y = height + 10;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);

        if (p.isGolden) {
          ctx.fillStyle = `rgba(247, 223, 164, ${p.alpha * 0.85})`;
          ctx.shadowColor = 'rgba(226, 186, 106, 0.7)';
          ctx.shadowBlur = 8;
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha * 0.9})`;
          ctx.shadowColor = 'rgba(255, 255, 255, 0.8)';
          ctx.shadowBlur = 6;
        }

        ctx.fill();
        ctx.shadowBlur = 0; // reset
      });

      requestAnimationFrame(renderParticles);
    };

    requestAnimationFrame(renderParticles);
  }
}

// Bootstrap application on DOM ready
window.addEventListener('DOMContentLoaded', () => {
  let storyStarted = false;

  const startStoryExperience = () => {
    if (storyStarted) return;
    storyStarted = true;

    document.body.classList.remove('story-locked');

    const viewport = document.getElementById('story-viewport');
    if (viewport) {
      viewport.scrollTop = 0;
    }

    new StoryExperience();
  };

  if (isSessionUnlocked()) {
    startStoryExperience();
    return;
  }

  const lockScreen = new LockScreen({
    mountTarget: document.getElementById('lock-screen-root'),
    onUnlockComplete: startStoryExperience
  });
  lockScreen.mount();
});
