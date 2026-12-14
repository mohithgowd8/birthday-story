/**
 * LockScreen.js
 * Standalone animated birthday-gift password entry experience.
 * Appears before "Story of Our Memories" and unlocks into Chapter 1.
 */

import gsap from 'gsap';
import { verifyGiftPassword, markSessionUnlocked } from './passwordGate.js';
import './LockScreen.css';

const ERROR_MESSAGE = "Oops! That's not the right password. Try again!";

export class LockScreen {
  constructor({ mountTarget, onUnlockComplete } = {}) {
    this.mountTarget = mountTarget || document.getElementById('lock-screen-root');
    this.onUnlockComplete = typeof onUnlockComplete === 'function' ? onUnlockComplete : () => {};
    this.isUnlocking = false;
    this.isPasswordVisible = false;
    this.timelines = [];

    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleInput = this.handleInput.bind(this);
    this.handleToggleVisibility = this.handleToggleVisibility.bind(this);
  }

  mount() {
    if (!this.mountTarget) return;

    this.mountTarget.innerHTML = this.renderMarkup();
    this.cacheElements();
    this.bindEvents();
    this.playEntranceAnimations();
  }

  cacheElements() {
    this.root = document.getElementById('gift-lock-screen');
    this.card = document.getElementById('gift-lock-card');
    this.form = document.getElementById('gift-lock-form');
    this.inputGroup = document.getElementById('lock-input-group');
    this.input = document.getElementById('gift-password-input');
    this.toggleBtn = document.getElementById('toggle-password-visibility');
    this.eyeOpenIcon = this.toggleBtn?.querySelector('.eye-open');
    this.eyeClosedIcon = this.toggleBtn?.querySelector('.eye-closed');
    this.errorEl = document.getElementById('lock-error-message');
    this.unlockBtn = document.getElementById('unlock-gift-btn');
    this.padlock = document.getElementById('gift-padlock');
    this.padlockShackle = document.getElementById('padlock-shackle');
    this.teddyGroup = document.getElementById('teddy-character');
    this.teddyArmWave = document.getElementById('teddy-wave-arm');
    this.giftBoxGroup = document.getElementById('teddy-gift-box');
    this.giftBoxLid = document.getElementById('gift-box-lid');
    this.giftGlowBurst = document.getElementById('gift-unlock-burst');
  }

  bindEvents() {
    this.form?.addEventListener('submit', this.handleSubmit);
    this.input?.addEventListener('input', this.handleInput);
    this.toggleBtn?.addEventListener('click', this.handleToggleVisibility);
  }

  unbindEvents() {
    this.form?.removeEventListener('submit', this.handleSubmit);
    this.input?.removeEventListener('input', this.handleInput);
    this.toggleBtn?.removeEventListener('click', this.handleToggleVisibility);
  }

  handleInput() {
    if (this.errorEl && !this.errorEl.classList.contains('is-empty')) {
      this.errorEl.textContent = '';
      this.errorEl.classList.add('is-empty');
      this.inputGroup?.classList.remove('has-error');
    }
  }

  handleToggleVisibility() {
    if (!this.input || !this.toggleBtn || this.isUnlocking) return;

    this.isPasswordVisible = !this.isPasswordVisible;
    this.input.type = this.isPasswordVisible ? 'text' : 'password';
    this.toggleBtn.setAttribute('aria-pressed', String(this.isPasswordVisible));
    this.toggleBtn.setAttribute(
      'aria-label',
      this.isPasswordVisible ? 'Hide password' : 'Show password'
    );

    this.eyeOpenIcon?.classList.toggle('hidden', this.isPasswordVisible);
    this.eyeClosedIcon?.classList.toggle('hidden', !this.isPasswordVisible);
    this.input.focus();
  }

  handleSubmit(event) {
    event.preventDefault();
    if (this.isUnlocking || !this.input) return;

    const value = this.input.value;

    if (verifyGiftPassword(value)) {
      this.triggerUnlockSequence();
    } else {
      this.triggerWrongPasswordFeedback();
    }
  }

  triggerWrongPasswordFeedback() {
    if (this.errorEl) {
      this.errorEl.textContent = ERROR_MESSAGE;
      this.errorEl.classList.remove('is-empty');
    }

    if (this.inputGroup) {
      this.inputGroup.classList.add('has-error');
      gsap.killTweensOf(this.inputGroup);
      gsap.fromTo(
        this.inputGroup,
        { x: 0 },
        {
          keyframes: [
            { x: -8, duration: 0.065 },
            { x: 8, duration: 0.065 },
            { x: -6, duration: 0.065 },
            { x: 5, duration: 0.065 },
            { x: -3, duration: 0.06 },
            { x: 0, duration: 0.06 }
          ],
          ease: 'power2.out'
        }
      );
    }

    this.input?.focus();
    this.input?.select();
  }

  playEntranceAnimations() {
    if (!this.card) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const introTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    introTl
      .fromTo(
        this.card,
        { opacity: 0, y: 22, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.85 }
      )
      .fromTo(
        '.lock-stagger',
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.55, stagger: 0.08 },
        '-=0.45'
      );

    this.timelines.push(introTl);
  }

  triggerUnlockSequence() {
    this.isUnlocking = true;
    markSessionUnlocked();

    if (this.input) {
      this.input.blur();
      this.input.readOnly = true;
    }
    if (this.unlockBtn) {
      this.unlockBtn.disabled = true;
      this.unlockBtn.classList.add('is-unlocked');
      const label = this.unlockBtn.querySelector('.btn-label');
      if (label) label.textContent = 'Opening Your Gift...';
    }

    if (this.errorEl) {
      this.errorEl.textContent = '';
      this.errorEl.classList.add('is-empty');
    }
    this.inputGroup?.classList.remove('has-error');
    this.inputGroup?.classList.add('is-success');

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      this.onUnlockComplete();
      this.destroy();
      return;
    }

    const unlockTl = gsap.timeline({
      onComplete: () => {
        this.destroy();
      }
    });

    // 1. Animate padlock opening
    if (this.padlockShackle) {
      unlockTl.to(this.padlockShackle, {
        y: -7,
        rotation: -24,
        transformOrigin: '80% 100%',
        duration: 0.42,
        ease: 'back.out(2)'
      });
    }

    if (this.padlock) {
      unlockTl.to(
        this.padlock,
        {
          scale: 1.12,
          filter: 'drop-shadow(0 0 16px rgba(212, 168, 83, 0.85))',
          duration: 0.35,
          ease: 'power2.out'
        },
        '<'
      );
    }

    // 2. Cute teddy + gift box reaction
    if (this.teddyGroup) {
      unlockTl.to(
        this.teddyGroup,
        {
          y: -8,
          scale: 1.03,
          duration: 0.38,
          ease: 'back.out(1.8)'
        },
        '-=0.18'
      );
    }

    if (this.teddyArmWave) {
      unlockTl.to(
        this.teddyArmWave,
        {
          rotation: -18,
          transformOrigin: '25% 25%',
          duration: 0.24,
          yoyo: true,
          repeat: 3,
          ease: 'sine.inOut'
        },
        '<'
      );
    }

    if (this.giftBoxLid) {
      unlockTl.to(
        this.giftBoxLid,
        {
          y: -14,
          rotation: -9,
          transformOrigin: '15% 80%',
          duration: 0.5,
          ease: 'back.out(1.8)'
        },
        '-=0.55'
      );
    }

    if (this.giftGlowBurst) {
      unlockTl.fromTo(
        this.giftGlowBurst,
        { opacity: 0, scale: 0.4 },
        { opacity: 1, scale: 1.35, duration: 0.65, ease: 'power2.out' },
        '-=0.45'
      );
    }

    // 3. Reveal existing story underneath and fade lock screen away smoothly
    unlockTl.call(() => {
      this.onUnlockComplete();
    }, [], '+=0.18');

    unlockTl.to(this.root, {
      opacity: 0,
      scale: 1.03,
      duration: 0.75,
      ease: 'power2.inOut'
    });

    this.timelines.push(unlockTl);
  }

  destroy() {
    this.unbindEvents();
    this.timelines.forEach(tl => tl.kill());
    this.timelines = [];
    if (this.mountTarget) {
      this.mountTarget.innerHTML = '';
      this.mountTarget.remove();
    }
  }

  renderMarkup() {
    return `
      <div id="gift-lock-screen" class="gift-lock-screen" role="dialog" aria-modal="true" aria-labelledby="lock-main-heading">
        <!-- Subtle Animated Warm Pastel Background -->
        <div class="lock-ambient-bg" aria-hidden="true">
          <div class="lock-aurora aurora-rose"></div>
          <div class="lock-aurora aurora-gold"></div>
          <div class="lock-aurora aurora-cream"></div>
          <div class="lock-ribbon-sheen"></div>
        </div>

        <!-- Sparse Floating Hearts & Delicate Sparkles -->
        <div class="lock-floating-accents" aria-hidden="true">
          <span class="floating-heart heart-1">♡</span>
          <span class="floating-heart heart-2">♥</span>
          <span class="floating-heart heart-3">♡</span>
          <span class="floating-heart heart-4">♥</span>
          <span class="floating-heart heart-5">♡</span>
          <span class="floating-sparkle sparkle-1">✦</span>
          <span class="floating-sparkle sparkle-2">✦</span>
          <span class="floating-sparkle sparkle-3">✧</span>
        </div>

        <!-- Premium Keepsake Gift Card -->
        <div id="gift-lock-card" class="gift-lock-card">
          <div class="gift-card-foil-border" aria-hidden="true"></div>
          <div class="gift-card-corner corner-tl" aria-hidden="true"></div>
          <div class="gift-card-corner corner-tr" aria-hidden="true"></div>
          <div class="gift-card-corner corner-bl" aria-hidden="true"></div>
          <div class="gift-card-corner corner-br" aria-hidden="true"></div>

          <!-- Left / Top Visual Stage: Animated Teddy Bear & Glowing Birthday Gift -->
          <div class="lock-visual-stage">
            <div class="stage-warm-halo" aria-hidden="true"></div>

            <!-- Keepsake Tag Badge -->
            <div class="keepsake-edition-pill lock-stagger">
              <span class="keepsake-dot"></span>
              <span>For Saniya · Birthday Surprise</span>
            </div>

            <!-- Custom Illustrated & Animated Plush Teddy Bear Holding a Glowing Gift -->
            <div class="teddy-stage-frame">
              <svg class="teddy-illustration" viewBox="0 0 320 310" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cute animated teddy bear holding a glowing birthday gift box">
                <defs>
                  <!-- Plush Fur Gradients -->
                  <radialGradient id="furBase" cx="42%" cy="32%" r="68%">
                    <stop offset="0%" stop-color="#ebd2b5" />
                    <stop offset="55%" stop-color="#d5ad84" />
                    <stop offset="100%" stop-color="#b48358" />
                  </radialGradient>
                  <radialGradient id="furHead" cx="40%" cy="30%" r="68%">
                    <stop offset="0%" stop-color="#f1dac0" />
                    <stop offset="55%" stop-color="#dbb48b" />
                    <stop offset="100%" stop-color="#ba895e" />
                  </radialGradient>
                  <radialGradient id="furCream" cx="50%" cy="40%" r="60%">
                    <stop offset="0%" stop-color="#fff8ef" />
                    <stop offset="100%" stop-color="#f2dec4" />
                  </radialGradient>
                  <radialGradient id="blushGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#f598aa" stop-opacity="0.72" />
                    <stop offset="100%" stop-color="#f598aa" stop-opacity="0" />
                  </radialGradient>
                  <linearGradient id="ribbonPink" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#f8b7c8" />
                    <stop offset="100%" stop-color="#df829b" />
                  </linearGradient>
                  <linearGradient id="goldFoil" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#fae5aa" />
                    <stop offset="50%" stop-color="#dfba68" />
                    <stop offset="100%" stop-color="#b88a36" />
                  </linearGradient>
                  <linearGradient id="giftBoxBody" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="#fff4f6" />
                    <stop offset="100%" stop-color="#f7d5df" />
                  </linearGradient>
                  <linearGradient id="giftBoxLidGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="#ffe7ee" />
                    <stop offset="100%" stop-color="#f4c4d2" />
                  </linearGradient>
                  <radialGradient id="giftGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#ffe8a8" stop-opacity="0.95" />
                    <stop offset="50%" stop-color="#f8b8c9" stop-opacity="0.45" />
                    <stop offset="100%" stop-color="#f8b8c9" stop-opacity="0" />
                  </radialGradient>
                  <filter id="softDrop" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#7c4e48" flood-opacity="0.18" />
                  </filter>
                </defs>

                <!-- Soft Ground Shadow -->
                <ellipse class="teddy-shadow" cx="160" cy="283" rx="88" ry="13" fill="#8b5d57" fill-opacity="0.15" />

                <!-- Unlock Golden Light Burst (hidden until unlocked) -->
                <g id="gift-unlock-burst" style="opacity: 0; transform-origin: 160px 215px;">
                  <circle cx="160" cy="215" r="78" fill="url(#giftGlow)" />
                  <path d="M160 132 L164 150 L160 156 L156 150 Z" fill="#fae29c" />
                  <path d="M108 158 L122 170 L118 176 L106 164 Z" fill="#f7b2c4" />
                  <path d="M212 158 L214 164 L202 176 L198 170 Z" fill="#fae29c" />
                </g>

                <!-- Teddy Bear Whole Group -->
                <g id="teddy-character" class="teddy-character" filter="url(#softDrop)">
                  <!-- Ears -->
                  <g class="teddy-ear-left">
                    <circle cx="96" cy="70" r="28" fill="url(#furHead)" />
                    <circle cx="98" cy="72" r="15" fill="url(#furCream)" />
                  </g>
                  <g class="teddy-ear-right">
                    <circle cx="224" cy="70" r="28" fill="url(#furHead)" />
                    <circle cx="222" cy="72" r="15" fill="url(#furCream)" />
                  </g>

                  <!-- Right Waving Arm (viewer's left) -->
                  <g id="teddy-wave-arm" class="teddy-wave-arm">
                    <path d="M98 164 C64 148, 48 118, 60 98 C71 81, 93 90, 102 115 C109 135, 114 148, 114 160 Z" fill="url(#furBase)" />
                    <!-- Cute Paw Pad -->
                    <ellipse cx="73" cy="108" rx="9" ry="11" transform="rotate(-24 73 108)" fill="url(#furCream)" />
                    <circle cx="67" cy="96" r="2.7" fill="url(#furCream)" />
                    <circle cx="75" cy="93" r="2.7" fill="url(#furCream)" />
                    <circle cx="82" cy="97" r="2.7" fill="url(#furCream)" />
                  </g>

                  <!-- Torso -->
                  <ellipse cx="160" cy="198" rx="64" ry="62" fill="url(#furBase)" />
                  <ellipse cx="160" cy="204" rx="41" ry="44" fill="url(#furCream)" />

                  <!-- Legs / Feet -->
                  <g class="teddy-feet">
                    <ellipse cx="114" cy="256" rx="28" ry="22" transform="rotate(-14 114 256)" fill="url(#furBase)" />
                    <ellipse cx="112" cy="257" rx="16" ry="12" transform="rotate(-14 112 257)" fill="url(#furCream)" />
                    <circle cx="105" cy="245" r="3" fill="url(#furCream)" />
                    <circle cx="113" cy="242" r="3" fill="url(#furCream)" />
                    <circle cx="121" cy="245" r="3" fill="url(#furCream)" />

                    <ellipse cx="206" cy="256" rx="28" ry="22" transform="rotate(14 206 256)" fill="url(#furBase)" />
                    <ellipse cx="208" cy="257" rx="16" ry="12" transform="rotate(14 208 257)" fill="url(#furCream)" />
                    <circle cx="199" cy="245" r="3" fill="url(#furCream)" />
                    <circle cx="207" cy="242" r="3" fill="url(#furCream)" />
                    <circle cx="215" cy="245" r="3" fill="url(#furCream)" />
                  </g>

                  <!-- Head -->
                  <g class="teddy-head">
                    <ellipse cx="160" cy="112" rx="68" ry="60" fill="url(#furHead)" />
                    <!-- Subtle Plush Stitching Seam -->
                    <path d="M160 54 Q161 68 160 80" stroke="#a6774d" stroke-opacity="0.25" stroke-width="1.4" stroke-dasharray="3 3" stroke-linecap="round" />

                    <!-- Rosy Cheeks -->
                    <ellipse cx="114" cy="126" rx="16" ry="11" fill="url(#blushGlow)" />
                    <ellipse cx="206" cy="126" rx="16" ry="11" fill="url(#blushGlow)" />

                    <!-- Muzzle -->
                    <ellipse cx="160" cy="128" rx="28" ry="22" fill="url(#furCream)" />

                    <!-- Cute Eyes with Blink -->
                    <g class="teddy-eyes">
                      <g class="teddy-eye">
                        <ellipse cx="132" cy="107" rx="7.2" ry="8" fill="#2d1e1b" />
                        <circle cx="129.5" cy="104" r="2.6" fill="#ffffff" />
                        <circle cx="134.2" cy="110" r="1.2" fill="#ffffff" fill-opacity="0.7" />
                      </g>
                      <g class="teddy-eye">
                        <ellipse cx="188" cy="107" rx="7.2" ry="8" fill="#2d1e1b" />
                        <circle cx="185.5" cy="104" r="2.6" fill="#ffffff" />
                        <circle cx="190.2" cy="110" r="1.2" fill="#ffffff" fill-opacity="0.7" />
                      </g>
                    </g>

                    <!-- Soft Eyebrows -->
                    <path d="M122 93 Q131 89 140 93" stroke="#996a42" stroke-width="2.2" stroke-linecap="round" opacity="0.65" />
                    <path d="M180 93 Q189 89 198 93" stroke="#996a42" stroke-width="2.2" stroke-linecap="round" opacity="0.65" />

                    <!-- Heart-Shaped Plush Nose & Sweet Smile -->
                    <path d="M153 118 C153 114, 160 114, 160 118 C160 114, 167 114, 167 118 C167 123, 160 127, 160 127 C160 127, 153 123, 153 118 Z" fill="#6b3e35" />
                    <ellipse cx="157" cy="117" rx="2" ry="1.1" fill="#ffffff" fill-opacity="0.35" />
                    <path d="M160 127 L160 133" stroke="#6b3e35" stroke-width="2" stroke-linecap="round" />
                    <path d="M150 134 Q155 139 160 133 Q165 139 170 134" stroke="#6b3e35" stroke-width="2" stroke-linecap="round" fill="none" />
                  </g>

                  <!-- Satin Ribbon Bow Tie -->
                  <g class="teddy-bow" transform="translate(160 165)">
                    <path d="M-4 0 L-22 -10 C-26 -12 -27 12 -22 10 Z" fill="url(#ribbonPink)" />
                    <path d="M4 0 L22 -10 C26 -12 27 12 22 10 Z" fill="url(#ribbonPink)" />
                    <circle cx="0" cy="0" r="6" fill="url(#goldFoil)" />
                  </g>

                  <!-- Left Paw Holding the Gift Box -->
                  <g class="teddy-holding-arm-right">
                    <path d="M214 162 C236 174, 240 202, 220 212 C207 218, 198 205, 200 186 Z" fill="url(#furBase)" />
                  </g>
                  <g class="teddy-holding-arm-left">
                    <path d="M106 184 C98 200, 108 218, 124 214 C135 211, 134 195, 122 184 Z" fill="url(#furBase)" />
                  </g>

                  <!-- Glowing Birthday Gift Box Held in Paws -->
                  <g id="teddy-gift-box" class="teddy-gift-box">
                    <!-- Soft Aura Behind Gift -->
                    <circle class="gift-ambient-aura" cx="160" cy="222" r="52" fill="url(#giftGlow)" />

                    <!-- Box Base -->
                    <rect x="120" y="198" width="80" height="58" rx="9" fill="url(#giftBoxBody)" stroke="#e6b76b" stroke-width="1.6" />
                    <!-- Vertical Gold Satin Ribbon -->
                    <rect x="153" y="198" width="14" height="58" fill="url(#goldFoil)" />
                    <!-- Horizontal Blush Ribbon Accent -->
                    <rect x="120" y="222" width="80" height="10" fill="url(#ribbonPink)" fill-opacity="0.65" />

                    <!-- Heart Seal Tag on Gift -->
                    <path d="M160 237 C160 237, 148 228, 148 221 C148 216, 154 214, 158 218 L160 220 L162 218 C166 214, 172 216, 172 221 C172 228, 160 237, 160 237 Z" fill="#e56f8c" stroke="#fff7ed" stroke-width="1.4" />

                    <!-- Box Lid + Ribbon Bow (animates open on unlock) -->
                    <g id="gift-box-lid" class="gift-box-lid">
                      <rect x="114" y="184" width="92" height="18" rx="6" fill="url(#giftBoxLidGrad)" stroke="#e6b76b" stroke-width="1.6" />
                      <rect x="153" y="184" width="14" height="18" fill="url(#goldFoil)" />
                      <!-- Top Gold Bow -->
                      <path d="M159 184 C146 168, 132 172, 138 184 Z" fill="url(#goldFoil)" stroke="#b88a36" stroke-width="0.8" />
                      <path d="M161 184 C174 168, 188 172, 182 184 Z" fill="url(#goldFoil)" stroke="#b88a36" stroke-width="0.8" />
                      <circle cx="160" cy="183" r="4.5" fill="#fae5aa" stroke="#b88a36" stroke-width="0.8" />
                    </g>

                    <!-- Resting Front Paws Clasping Gift Sides -->
                    <ellipse cx="121" cy="215" rx="12" ry="10" fill="url(#furHead)" />
                    <ellipse cx="199" cy="215" rx="12" ry="10" fill="url(#furHead)" />
                  </g>
                </g>
              </svg>
            </div>
          </div>

          <!-- Right / Bottom Panel: Emotional Copy & Password Lock Form -->
          <div class="lock-content-panel">
            <div class="lock-emblem-wrap lock-stagger">
              <div id="gift-padlock" class="gift-padlock" aria-hidden="true">
                <svg viewBox="0 0 36 36" width="26" height="26" fill="none">
                  <path id="padlock-shackle" d="M11 16V11.5C11 7.634 14.134 4.5 18 4.5C21.866 4.5 25 7.634 25 11.5V16" stroke="url(#lockGoldGrad)" stroke-width="2.4" stroke-linecap="round"/>
                  <rect x="7.5" y="15.5" width="21" height="15.5" rx="4.5" fill="url(#lockBodyGrad)" stroke="#c79540" stroke-width="1.3"/>
                  <circle cx="18" cy="22.5" r="2.1" fill="#6f4722"/>
                  <path d="M18 24V27" stroke="#6f4722" stroke-width="1.8" stroke-linecap="round"/>
                  <defs>
                    <linearGradient id="lockGoldGrad" x1="11" y1="4" x2="25" y2="16" gradientUnits="userSpaceOnUse">
                      <stop stop-color="#f3d68b"/>
                      <stop offset="1" stop-color="#c38d38"/>
                    </linearGradient>
                    <linearGradient id="lockBodyGrad" x1="8" y1="15" x2="28" y2="31" gradientUnits="userSpaceOnUse">
                      <stop stop-color="#fbe7b2"/>
                      <stop offset="1" stop-color="#d8a64f"/>
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>

            <h1 id="lock-main-heading" class="lock-main-title lock-stagger">
              A Little Surprise For You
            </h1>

            <p class="lock-subtitle lock-stagger">
              Before entering our little world of memories...
            </p>

            <div class="lock-divider lock-stagger" aria-hidden="true">
              <span class="divider-wing"></span>
              <span class="divider-heart">♡</span>
              <span class="divider-wing"></span>
            </div>

            <p class="lock-prompt-title lock-stagger">Unlock Your Gift</p>

            <form id="gift-lock-form" class="lock-form lock-stagger" novalidate>
              <label class="sr-only" for="gift-password-input">Gift Password</label>

              <div id="lock-input-group" class="lock-input-group">
                <span class="input-leading-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="7.5" cy="15.5" r="4.5"/>
                    <path d="m21 2-9.6 9.6"/>
                    <path d="m15.5 7.5 3 3L22 7l-3-3"/>
                  </svg>
                </span>

                <input
                  id="gift-password-input"
                  class="lock-password-input"
                  type="password"
                  name="gift-password"
                  autocomplete="off"
                  autocapitalize="off"
                  spellcheck="false"
                  placeholder="Enter secret password"
                  aria-describedby="lock-hint-box lock-error-message"
                />

                <button
                  type="button"
                  id="toggle-password-visibility"
                  class="toggle-visibility-btn"
                  aria-label="Show password"
                  aria-pressed="false"
                  title="Show / Hide password"
                >
                  <svg class="eye-open" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                  <svg class="eye-closed hidden" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/>
                    <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/>
                    <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/>
                    <line x1="2" y1="2" x2="22" y2="22"/>
                  </svg>
                </button>
              </div>

              <div id="lock-error-message" class="lock-error-message is-empty" role="status" aria-live="polite"></div>

              <div id="lock-hint-box" class="lock-hint-box">
                <span class="hint-label">Password Hint:</span>
                <span class="hint-text">“Mixing of our birthdays”</span>
              </div>

              <button type="submit" id="unlock-gift-btn" class="unlock-gift-btn">
                <span class="btn-shimmer" aria-hidden="true"></span>
                <span class="btn-label">Unlock My Gift</span>
                <svg class="btn-arrow" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M5 12h14"/>
                  <path d="m12 5 7 7-7 7"/>
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    `;
  }
}
