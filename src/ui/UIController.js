import gsap from 'gsap';
import { PERSONAL_LETTER } from '../scenes/StoryData.js';

export class UIController {
  constructor(storyChapters, options = {}) {
    this.chapters = storyChapters;
    this.currentIndex = 0;
    this.isTransitioning = false;
    this.isWheeling = false;
    this.wheelTimeout = null;

    this.onNavigate = options.onNavigate || (() => {});
    this.onSoundToggle = options.onSoundToggle || (() => {});
    this.onCakeIgnite = options.onCakeIgnite || (() => {});
    this.onEnter = options.onEnter || (() => {});

    // Cache Core DOM Elements
    this.viewport = document.getElementById('story-viewport');
    this.scenes = document.querySelectorAll('.story-scene');
    this.chapterLabel = document.getElementById('chapter-label');
    this.soundToggleBtn = document.getElementById('sound-toggle');
    this.soundOnIcon = this.soundToggleBtn?.querySelector('.sound-on');
    this.soundOffIcon = this.soundToggleBtn?.querySelector('.sound-off');

    this.chaptersMenuBtn = document.getElementById('chapters-menu-btn');
    this.chaptersDrawer = document.getElementById('chapters-drawer');
    this.closeDrawerBtn = document.getElementById('close-drawer-btn');
    this.chaptersList = document.getElementById('chapters-list');

    this.prevBtn = document.getElementById('prev-btn');
    this.nextBtn = document.getElementById('next-btn');
    this.timelineTrack = document.getElementById('timeline-track');

    // Chapter 1
    this.enterStoryBtn = document.getElementById('enter-story-btn');

    // Chapter 3: Maths Record
    this.editableRoom = document.getElementById('editable-room-number');

    // Chapter 4: First WhatsApp Chat
    this.chatMessagesCh4 = document.getElementById('chat-messages-ch4');
    this.replayChatCh4Btn = document.getElementById('replay-chat-ch4-btn');
    this.chatCh4Animated = false;
    this.chatTimers = [];

    // Chapter 6: First Phone Call
    this.callIncomingView = document.getElementById('call-incoming-view');
    this.callConnectedView = document.getElementById('call-connected-view');
    this.acceptCallBtn = document.getElementById('accept-call-btn');
    this.declineCallBtn = document.getElementById('decline-call-btn');
    this.reconnectCallBtn = document.getElementById('reconnect-call-btn');
    this.callTimerBadge = document.getElementById('call-timer-badge');
    this.callDialogueStream = document.getElementById('call-dialogue-stream');
    this.callHappyMoment = document.getElementById('call-happy-moment');
    this.callTimerInterval = null;
    this.autoPickupTimeout = null;
    this.callMomentTimeout = null;
    this.callHasAutoPickedUp = false;

    // Chapter 7: First Video Call (59 seconds)
    this.videoUnaccepted = document.getElementById('video-unaccepted-overlay');
    this.videoConnected = document.getElementById('video-connected-overlay');
    this.videoEnded = document.getElementById('video-ended-overlay');
    this.acceptVideoBtn = document.getElementById('accept-video-btn');
    this.fastForwardVideoBtn = document.getElementById('fast-forward-video-btn');
    this.endVideoBtn = document.getElementById('end-video-btn');
    this.replayVideoBtn = document.getElementById('replay-video-btn');
    this.videoCallTimer = document.getElementById('video-call-timer');
    this.videoProgressFill = document.getElementById('video-progress-fill');
    this.videoTimerInterval = null;
    this.videoSeconds = 0;

    // Chapter 8: Trust
    this.teluguRadiantQuote = document.getElementById('telugu-radiant-quote');
    this.englishTranslatedQuote = document.getElementById('english-translated-quote');

    // Chapter 10: Birthday Celebration
    this.candleFlame = document.getElementById('candle-flame');
    this.cakeWishBtn = document.getElementById('cake-wish-btn');
    this.openYourLetterNavBtn = document.getElementById('open-your-letter-nav-btn');

    // Chapter 11: The Sealed Letter & Ending
    this.waxSealTarget = document.getElementById('wax-seal-click-target');
    this.openLetterBtn = document.getElementById('open-letter-btn');
    this.envelopeFlap = document.getElementById('envelope-flap');
    this.envelopeSealedView = document.getElementById('envelope-sealed-view');
    this.letterUnfoldedView = document.getElementById('letter-unfolded-view');
    this.parchmentSheet = document.getElementById('parchment-sheet');
    this.closeLetterViewBtn = document.getElementById('close-letter-view-btn');
    this.replayStoryBtn = document.getElementById('replay-story-btn');
    this.letterGreeting = document.getElementById('letter-greeting');
    this.letterBody = document.getElementById('letter-body');
    this.letterSalutation = document.getElementById('letter-salutation');
    this.letterSignature = document.getElementById('letter-signature');
    this.openFinalWishBtn = document.getElementById('open-final-wish-btn');
    this.finalBirthdayEnding = document.getElementById('final-birthday-ending');
    this.backToLetterBtn = document.getElementById('back-to-letter-btn');
    this.isOpeningLetter = false;

    // Initialize UI, bindings & observers
    this.initTimelineUI();
    this.bindEvents();
    this.initLetterContent();
    this.setupIntersectionObserver();
    this.updateSceneState(0);
  }

  /* ------------------------------------------------------------------------
     TIMELINE & DRAWER SETUP
     ------------------------------------------------------------------------ */
  initTimelineUI() {
    // 1. Bottom Timeline Pips (11 Pips)
    if (this.timelineTrack) {
      this.timelineTrack.innerHTML = '';
      this.chapters.forEach((ch, idx) => {
        const pip = document.createElement('button');
        pip.className = `timeline-pip ${idx === 0 ? 'active' : ''}`;
        pip.setAttribute('aria-label', `Chapter ${ch.number}: ${ch.shortTitle}`);
        pip.setAttribute('title', `${ch.number} · ${ch.shortTitle}`);
        pip.addEventListener('click', (e) => {
          e.stopPropagation();
          this.goToChapter(idx);
        });
        this.timelineTrack.appendChild(pip);
      });
    }

    // 2. Slide-out Drawer List (11 Chapters)
    if (this.chaptersList) {
      this.chaptersList.innerHTML = '';
      this.chapters.forEach((ch, idx) => {
        const li = document.createElement('li');
        const btn = document.createElement('button');
        btn.innerHTML = `
          <span class="ch-num">${ch.number}</span>
          <span class="ch-title">${ch.shortTitle}</span>
        `;
        btn.addEventListener('click', () => {
          this.goToChapter(idx);
          this.closeDrawer();
        });
        li.appendChild(btn);
        this.chaptersList.appendChild(li);
      });
    }
  }

  initLetterContent() {
    if (this.letterGreeting && PERSONAL_LETTER?.greeting) {
      this.letterGreeting.textContent = PERSONAL_LETTER.greeting;
    }
    if (this.letterBody && PERSONAL_LETTER?.body) {
      this.letterBody.innerHTML = '';
      PERSONAL_LETTER.body.split('\n\n').forEach((paragraph) => {
        const p = document.createElement('p');
        p.className = 'letter-paragraph';
        p.textContent = paragraph;
        this.letterBody.appendChild(p);
      });
    }
    if (this.letterSalutation && PERSONAL_LETTER?.salutation) {
      this.letterSalutation.textContent = PERSONAL_LETTER.salutation;
    }
    if (this.letterSignature && PERSONAL_LETTER?.signature) {
      this.letterSignature.textContent = PERSONAL_LETTER.signature;
    }
  }

  /* ------------------------------------------------------------------------
     CRITICAL SCROLLING & INTERACTION LOGIC
     ------------------------------------------------------------------------ */
  setupIntersectionObserver() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.52) {
          const idx = parseInt(entry.target.getAttribute('data-index'), 10);
          if (!isNaN(idx) && idx !== this.currentIndex) {
            this.currentIndex = idx;
            this.updateSceneState(idx);
            this.onNavigate(idx);
            this.triggerSceneInteractiveFeatures(idx);
          }
        }
      });
    }, {
      root: this.viewport,
      threshold: [0.52]
    });

    this.scenes.forEach(scene => observer.observe(scene));
  }

  bindEvents() {
    // Prev / Next button handlers
    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => {
        if (this.currentIndex > 0) this.goToChapter(this.currentIndex - 1);
      });
    }

    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => {
        if (this.currentIndex < this.chapters.length - 1) {
          this.goToChapter(this.currentIndex + 1);
        } else {
          this.goToChapter(0);
        }
      });
    }

    // Mobile jump buttons (↓)
    document.querySelectorAll('.mobile-jump-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const nextIdx = parseInt(btn.getAttribute('data-next'), 10);
        if (!isNaN(nextIdx)) {
          this.goToChapter(nextIdx);
        }
      });
    });

    // Sound toggle
    if (this.soundToggleBtn) {
      this.soundToggleBtn.addEventListener('click', () => {
        const isMuted = this.onSoundToggle();
        if (this.soundOnIcon && this.soundOffIcon) {
          this.soundOnIcon.classList.toggle('hidden', isMuted);
          this.soundOffIcon.classList.toggle('hidden', !isMuted);
        }
      });
    }

    // Timeline Drawer toggle
    if (this.chaptersMenuBtn) this.chaptersMenuBtn.addEventListener('click', () => this.openDrawer());
    if (this.closeDrawerBtn) this.closeDrawerBtn.addEventListener('click', () => this.closeDrawer());

    // Chapter 1: Enter Our Story
    if (this.enterStoryBtn) {
      this.enterStoryBtn.addEventListener('click', () => {
        this.onEnter();
        this.goToChapter(1);
      });
    }

    // Chapter 4: Replay Chat
    if (this.replayChatCh4Btn) {
      this.replayChatCh4Btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.playFirstWhatsAppChat();
      });
    }

    // Chapter 6: Phone Call
    if (this.acceptCallBtn) {
      this.acceptCallBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.startPhoneCall();
      });
    }

    if (this.declineCallBtn) {
      this.declineCallBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (this.autoPickupTimeout) clearTimeout(this.autoPickupTimeout);
        const label = document.getElementById('call-status-text');
        if (label) label.textContent = 'Call Declined · Calling back in 2s...';
        this.autoPickupTimeout = setTimeout(() => {
          this.resetPhoneCall(true);
        }, 2000);
      });
    }

    if (this.reconnectCallBtn) {
      this.reconnectCallBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.resetPhoneCall(true);
      });
    }

    // Chapter 7: Video Call
    if (this.acceptVideoBtn) {
      this.acceptVideoBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.startVideoCall();
      });
    }

    if (this.fastForwardVideoBtn) {
      this.fastForwardVideoBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.videoSeconds = 59;
        if (this.videoCallTimer) this.videoCallTimer.textContent = '00:59';
        if (this.videoProgressFill) this.videoProgressFill.style.width = '100%';
        this.endVideoCall();
      });
    }

    if (this.endVideoBtn) {
      this.endVideoBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.endVideoCall();
      });
    }

    if (this.replayVideoBtn) {
      this.replayVideoBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.resetVideoCall();
      });
    }

    // Chapter 9: Montage / Filmstrip node clicks
    document.querySelectorAll('.memory-film-cell, .montage-node').forEach(node => {
      node.addEventListener('click', () => {
        const targetIdx = parseInt(node.getAttribute('data-target'), 10);
        if (!isNaN(targetIdx)) {
          this.goToChapter(targetIdx);
        }
      });
    });

    // Subtle physical presence: Desktop mouse-tilt parallax for tactile props & devices
    if (window.innerWidth > 768) {
      window.addEventListener('mousemove', (e) => {
        const normX = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
        const normY = (e.clientY / window.innerHeight - 0.5) * 2;

        const activeDevices = document.querySelectorAll('.story-scene.active .realistic-smartphone-device');
        activeDevices.forEach(dev => {
          gsap.to(dev, {
            rotationY: normX * 4,
            rotationX: -normY * 4,
            transformPerspective: 800,
            duration: 0.8,
            ease: 'power1.out'
          });
        });

        const activeProps = document.querySelectorAll('.story-scene.active .tactile-notebook-prop');
        activeProps.forEach(prop => {
          gsap.to(prop, {
            rotationY: normX * 3,
            rotationX: 8 - normY * 3,
            duration: 0.8,
            ease: 'power1.out'
          });
        });
      }, { passive: true });
    }

    // Chapter 10: Birthday Cake Celebration & Nav to Letter
    if (this.cakeWishBtn) {
      this.cakeWishBtn.addEventListener('click', () => this.triggerCelebration());
    }

    if (this.openYourLetterNavBtn) {
      this.openYourLetterNavBtn.addEventListener('click', () => {
        this.goToChapter(10); // Chapter 11 (index 10)
        setTimeout(() => {
          this.openLetterAction();
        }, 600);
      });
    }

    // Chapter 11: Envelope & Letter Actions
    if (this.waxSealTarget) this.waxSealTarget.addEventListener('click', () => this.openLetterAction());
    if (this.openLetterBtn) this.openLetterBtn.addEventListener('click', () => this.openLetterAction());

    if (this.closeLetterViewBtn) {
      this.closeLetterViewBtn.addEventListener('click', () => {
        if (this.envelopeSealedView && this.letterUnfoldedView) {
          this.isOpeningLetter = false;
          if (this.envelopeFlap) this.envelopeFlap.style.transform = 'rotateX(0deg)';
          if (this.waxSealTarget) {
            const seal = this.waxSealTarget.querySelector('.wax-seal-circle');
            if (seal) gsap.set(seal, { clearProps: 'transform,opacity' });
          }
          this.letterUnfoldedView.classList.add('hidden');
          this.envelopeSealedView.classList.remove('hidden');
          gsap.fromTo(this.envelopeSealedView, { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 0.4 });
        }
      });
    }

    if (this.openFinalWishBtn) {
      this.openFinalWishBtn.addEventListener('click', () => this.openFinalWishAction());
    }

    if (this.backToLetterBtn) {
      this.backToLetterBtn.addEventListener('click', () => this.backToLetterAction());
    }

    // Replay Story Action
    if (this.replayStoryBtn) {
      this.replayStoryBtn.addEventListener('click', () => {
        this.goToChapter(0);
        this.resetAllInteractions();
      });
    }

    // Keyboard navigation
    window.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable) return;

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        if (this.currentIndex < this.chapters.length - 1) {
          this.goToChapter(this.currentIndex + 1);
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        if (this.currentIndex > 0) {
          this.goToChapter(this.currentIndex - 1);
        }
      } else if (e.key.toLowerCase() === 'm' && this.soundToggleBtn) {
        this.soundToggleBtn.click();
      }
    });

    // Intelligent Desktop Wheel Handler: One scroll = One complete chapter!
    if (this.viewport) {
      this.viewport.addEventListener('wheel', (e) => {
        // If user is inside an internally scrollable area that is not at its bounds, let it scroll
        const scrollableChild = e.target.closest('.scrollable-content, .parchment-sheet');
        if (scrollableChild && scrollableChild.scrollHeight > scrollableChild.clientHeight) {
          const atTop = scrollableChild.scrollTop <= 0 && e.deltaY < 0;
          const atBottom = scrollableChild.scrollTop + scrollableChild.clientHeight >= scrollableChild.scrollHeight - 2 && e.deltaY > 0;
          if (!atTop && !atBottom) return; // Allow natural inner scrolling
        }

        if (this.isWheeling) {
          e.preventDefault();
          return;
        }

        if (Math.abs(e.deltaY) > 25) {
          e.preventDefault();
          this.isWheeling = true;

          if (e.deltaY > 0 && this.currentIndex < this.chapters.length - 1) {
            this.goToChapter(this.currentIndex + 1);
          } else if (e.deltaY < 0 && this.currentIndex > 0) {
            this.goToChapter(this.currentIndex - 1);
          }

          if (this.wheelTimeout) clearTimeout(this.wheelTimeout);
          this.wheelTimeout = setTimeout(() => {
            this.isWheeling = false;
          }, 650);
        }
      }, { passive: false });
    }
  }

  goToChapter(index) {
    if (index < 0 || index >= this.chapters.length) return;

    const targetScene = document.getElementById(this.chapters[index].id);
    if (targetScene) {
      targetScene.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    this.currentIndex = index;
    this.updateSceneState(index);
    this.onNavigate(index);
    this.triggerSceneInteractiveFeatures(index);
  }

  updateSceneState(index) {
    const chapter = this.chapters[index];
    if (!chapter) return;

    // 1. Update active class on scenes
    this.scenes.forEach((sc, sIdx) => {
      sc.classList.toggle('active', sIdx === index);
    });

    // 2. Top chapter indicator
    if (this.chapterLabel) {
      this.chapterLabel.textContent = `${chapter.number} / 11 · ${chapter.shortTitle}`;
    }

    // 3. Bottom nav buttons state
    if (this.prevBtn) this.prevBtn.disabled = index === 0;
    if (this.nextBtn) {
      this.nextBtn.setAttribute('aria-label', index === this.chapters.length - 1 ? 'Revisit story' : 'Next chapter');
    }

    // 4. Update timeline pips
    if (this.timelineTrack) {
      const pips = this.timelineTrack.querySelectorAll('.timeline-pip');
      pips.forEach((pip, pIdx) => {
        pip.classList.toggle('active', pIdx === index);
        pip.classList.toggle('passed', pIdx < index);
      });
    }

    // 5. Update drawer list items
    if (this.chaptersList) {
      const drawerButtons = this.chaptersList.querySelectorAll('button');
      drawerButtons.forEach((btn, bIdx) => {
        btn.classList.toggle('current', bIdx === index);
      });
    }
  }

  triggerSceneInteractiveFeatures(index) {
    // Chapter 4 (index 3): First WhatsApp Chat
    if (index === 3 && !this.chatCh4Animated) {
      this.playFirstWhatsAppChat();
      this.chatCh4Animated = true;
    }

    // Chapter 6 (index 5): Auto-pickup incoming call after ~2 seconds
    if (index === 5) {
      if (!this.callHasAutoPickedUp && this.callConnectedView?.classList.contains('hidden')) {
        this.schedulePhoneAutoPickup();
      }
    } else if (this.autoPickupTimeout) {
      clearTimeout(this.autoPickupTimeout);
      this.autoPickupTimeout = null;
    }

    // Chapter 8 (index 7): Words of Trust
    if (index === 7) {
      this.revealTrustQuotes();
    }
  }

  /* ------------------------------------------------------------------------
     CHAPTER 4: REALISTIC FIRST WHATSAPP CHAT SIMULATION
     ------------------------------------------------------------------------ */
  playFirstWhatsAppChat() {
    if (!this.chatMessagesCh4) return;
    this.chatTimers.forEach(t => clearTimeout(t));
    this.chatTimers = [];
    this.chatMessagesCh4.innerHTML = '';

    const chData = this.chapters[3];
    const messages = chData?.messages || [
      { sender: 'me', text: 'Hi, maths notes/assignment pampisthava?', time: '09:14 PM' },
      { sender: 'saniya', text: 'Ha, okay.', time: '09:16 PM' },
      { sender: 'me', text: 'Thank you.', time: '09:17 PM' },
      { sender: 'saniya', text: 'Enduku thank you?', time: '09:17 PM' },
      { sender: 'me', text: 'Reply ichinanduku.', time: '09:18 PM' }
    ];

    let delay = 350;

    // 1. First Message (ME)
    this.chatTimers.push(setTimeout(() => {
      this.appendChatBubble(messages[0]);
    }, delay));

    // 2. Saniya Typing Indicator
    delay += 950;
    this.chatTimers.push(setTimeout(() => {
      this.showTypingIndicator();
    }, delay));

    // 3. Saniya Reply ("Ha, okay.")
    delay += 1100;
    this.chatTimers.push(setTimeout(() => {
      this.removeTypingIndicator();
      this.appendChatBubble(messages[1]);
    }, delay));

    // 4. My Thanks ("Thank you.")
    delay += 850;
    this.chatTimers.push(setTimeout(() => {
      this.appendChatBubble(messages[2]);
    }, delay));

    // 5. Saniya Typing Indicator before asking why
    delay += 900;
    this.chatTimers.push(setTimeout(() => {
      this.showTypingIndicator();
    }, delay));

    // 6. Saniya Question ("Enduku thank you?")
    delay += 1050;
    this.chatTimers.push(setTimeout(() => {
      this.removeTypingIndicator();
      this.appendChatBubble(messages[3]);
    }, delay));

    // 7. My Explanation ("Appudu reply ichav kada, anduke thank you cheppanu.")
    delay += 1100;
    this.chatTimers.push(setTimeout(() => {
      this.appendChatBubble(messages[4]);
    }, delay));
  }

  appendChatBubble(msg) {
    if (!this.chatMessagesCh4) return;
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${msg.sender}`;
    bubble.innerHTML = `
      <div class="bubble-text">${msg.text}</div>
      <span class="bubble-meta">${msg.time} · Sent</span>
    `;
    this.chatMessagesCh4.appendChild(bubble);
    this.chatMessagesCh4.scrollTop = this.chatMessagesCh4.scrollHeight;
  }

  showTypingIndicator() {
    if (!this.chatMessagesCh4) return;
    if (document.getElementById('typing-indicator-node')) return;

    const typingEl = document.createElement('div');
    typingEl.className = 'typing-dots';
    typingEl.id = 'typing-indicator-node';
    typingEl.innerHTML = `
      <span class="typing-dot"></span>
      <span class="typing-dot"></span>
      <span class="typing-dot"></span>
    `;
    this.chatMessagesCh4.appendChild(typingEl);
    this.chatMessagesCh4.scrollTop = this.chatMessagesCh4.scrollHeight;
  }

  removeTypingIndicator() {
    const el = document.getElementById('typing-indicator-node');
    if (el) el.remove();
  }

  /* ------------------------------------------------------------------------
     CHAPTER 6: PHONE CALL INTERACTION (FAST AUTO PICKUP ON SLIDE OPEN)
     ------------------------------------------------------------------------ */
  schedulePhoneAutoPickup() {
    if (this.autoPickupTimeout) clearTimeout(this.autoPickupTimeout);
    const hint = document.getElementById('pickup-hint');
    if (hint) hint.textContent = 'Picking up...';

    this.autoPickupTimeout = setTimeout(() => {
      this.autoPickupTimeout = null;
      this.startPhoneCall();
    }, 550);
  }

  startPhoneCall() {
    if (!this.callIncomingView || !this.callConnectedView) return;
    if (this.autoPickupTimeout) {
      clearTimeout(this.autoPickupTimeout);
      this.autoPickupTimeout = null;
    }

    this.callHasAutoPickedUp = true;

    if (this.callHappyMoment) {
      this.callHappyMoment.classList.add('hidden');
    }

    // Run Call Timer
    let seconds = 0;
    if (this.callTimerBadge) this.callTimerBadge.textContent = 'Connected · 00:00';
    if (this.callTimerInterval) clearInterval(this.callTimerInterval);
    this.callTimerInterval = setInterval(() => {
      seconds++;
      const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
      const secs = String(seconds % 60).padStart(2, '0');
      if (this.callTimerBadge) {
        this.callTimerBadge.textContent = `Connected · ${mins}:${secs}`;
      }
    }, 1000);

    // Quick pickup animation -> reveal connected call screen and dialogue matter
    gsap.killTweensOf([this.callIncomingView, this.callConnectedView]);
    gsap.to(this.callIncomingView, {
      opacity: 0,
      scale: 0.94,
      duration: 0.18,
      ease: 'power2.in',
      onComplete: () => {
        this.callIncomingView.classList.add('hidden');
        gsap.set(this.callIncomingView, { clearProps: 'opacity,scale' });
        this.callConnectedView.classList.remove('hidden');
        gsap.fromTo(
          this.callConnectedView,
          { opacity: 0, y: 10, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.28, ease: 'power2.out' }
        );
      }
    });

    // Animate dialogue sequence briskly one line at a time right after pickup
    let totalDialogueMs = 3600;
    if (this.callDialogueStream) {
      const items = this.callDialogueStream.querySelectorAll('.phone-dialogue-item');
      items.forEach((item, idx) => {
        item.style.animation = 'none';
        void item.offsetWidth;
        item.style.animation = '';
        item.style.animationDelay = `${0.26 + idx * 0.34}s`;
      });
      totalDialogueMs = (0.26 + (items.length - 1) * 0.34 + 0.45) * 1000;
    }

    // Reveal the happy moment beneath the dialogue after the conversation
    if (this.callMomentTimeout) clearTimeout(this.callMomentTimeout);
    this.callMomentTimeout = setTimeout(() => {
      if (this.callHappyMoment) {
        this.callHappyMoment.classList.remove('hidden');
        gsap.fromTo(
          this.callHappyMoment,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out' }
        );
      }
    }, totalDialogueMs);
  }

  resetPhoneCall(autoPickupAgain = false) {
    if (this.callTimerInterval) clearInterval(this.callTimerInterval);
    if (this.autoPickupTimeout) clearTimeout(this.autoPickupTimeout);
    if (this.callMomentTimeout) clearTimeout(this.callMomentTimeout);

    if (this.callConnectedView) this.callConnectedView.classList.add('hidden');
    if (this.callIncomingView) this.callIncomingView.classList.remove('hidden');
    if (this.callHappyMoment) this.callHappyMoment.classList.add('hidden');

    const label = document.getElementById('call-status-text');
    if (label) label.textContent = 'Calling back · 11:48 AM';

    if (autoPickupAgain) {
      this.schedulePhoneAutoPickup();
    } else {
      this.callHasAutoPickedUp = false;
    }
  }

  /* ------------------------------------------------------------------------
     CHAPTER 7: FIRST VIDEO CALL (59 SECONDS COUNT)
     ------------------------------------------------------------------------ */
  startVideoCall() {
    if (!this.videoUnaccepted || !this.videoConnected) return;

    this.videoUnaccepted.classList.add('hidden');
    this.videoConnected.classList.remove('hidden');

    this.videoSeconds = 0;
    if (this.videoTimerInterval) clearInterval(this.videoTimerInterval);

    this.videoTimerInterval = setInterval(() => {
      this.videoSeconds++;
      const mins = String(Math.floor(this.videoSeconds / 60)).padStart(2, '0');
      const secs = String(this.videoSeconds % 60).padStart(2, '0');

      if (this.videoCallTimer) {
        this.videoCallTimer.textContent = `${mins}:${secs}`;
      }

      if (this.videoProgressFill) {
        const pct = Math.min((this.videoSeconds / 59) * 100, 100);
        this.videoProgressFill.style.width = `${pct}%`;
      }

      // Automatically end at 59 seconds (authentic memory detail)
      if (this.videoSeconds >= 59) {
        this.endVideoCall();
      }
    }, 1000);
  }

  endVideoCall() {
    if (this.videoTimerInterval) clearInterval(this.videoTimerInterval);
    if (this.videoConnected) this.videoConnected.classList.add('hidden');
    if (this.videoEnded) this.videoEnded.classList.remove('hidden');
  }

  resetVideoCall() {
    if (this.videoTimerInterval) clearInterval(this.videoTimerInterval);
    this.videoSeconds = 0;
    if (this.videoEnded) this.videoEnded.classList.add('hidden');
    if (this.videoConnected) this.videoConnected.classList.add('hidden');
    if (this.videoUnaccepted) this.videoUnaccepted.classList.remove('hidden');
    if (this.videoCallTimer) this.videoCallTimer.textContent = '00:00';
    if (this.videoProgressFill) this.videoProgressFill.style.width = '0%';
  }

  /* ------------------------------------------------------------------------
     CHAPTER 8: GENTLE WORDS OF TRUST REVEAL
     ------------------------------------------------------------------------ */
  revealTrustQuotes() {
    if (this.teluguRadiantQuote && this.englishTranslatedQuote) {
      gsap.fromTo(this.teluguRadiantQuote, 
        { opacity: 0, y: 15, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'power2.out' }
      );
      gsap.fromTo(this.englishTranslatedQuote, 
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.6, ease: 'power2.out' }
      );
    }
  }

  /* ------------------------------------------------------------------------
     CHAPTER 10: BIRTHDAY CAKE & CONFETTI CELEBRATION
     ------------------------------------------------------------------------ */
  triggerCelebration() {
    this.onCakeIgnite();

    if (this.candleFlame) {
      this.candleFlame.classList.add('extinguished');
    }

    if (this.cakeWishBtn) {
      this.cakeWishBtn.innerHTML = `<span>✨ Wish Made! Happy Birthday, Saniya! ♡</span>`;
      this.cakeWishBtn.style.borderColor = '#f7dfa4';
    }

    this.triggerConfetti();
  }

  triggerConfetti() {
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100vw';
    canvas.style.height = '100vh';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '150';
    document.body.appendChild(canvas);

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext('2d');

    const particles = [];
    const colors = ['#e2ba6a', '#f9cbbe', '#ffffff', '#ffd700', '#f79b76', '#e06b9b', '#93c5fd'];

    for (let i = 0; i < 110; i++) {
      particles.push({
        x: canvas.width / 2 + (Math.random() - 0.5) * 180,
        y: canvas.height * 0.55,
        vx: (Math.random() - 0.5) * 15,
        vy: -Math.random() * 13 - 6,
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 12,
        alpha: 1
      });
    }

    const animateConfetti = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.28;
        p.rotation += p.vRot;
        p.alpha -= 0.008;

        if (p.alpha > 0) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.7);
          ctx.restore();
        }
      });

      if (alive) {
        requestAnimationFrame(animateConfetti);
      } else {
        canvas.remove();
      }
    };

    requestAnimationFrame(animateConfetti);
  }

  /* ------------------------------------------------------------------------
     CHAPTER 11: SEALED ENVELOPE OPENING ACTION
     ------------------------------------------------------------------------ */
  openLetterAction() {
    if (!this.envelopeSealedView || !this.letterUnfoldedView || this.isOpeningLetter) return;
    if (!this.letterUnfoldedView.classList.contains('hidden')) return;

    this.isOpeningLetter = true;
    const seal = this.waxSealTarget?.querySelector('.wax-seal-circle');

    const tl = gsap.timeline({
      onComplete: () => {
        this.isOpeningLetter = false;
      }
    });

    if (seal) {
      tl.to(seal, {
        scale: 1.14,
        opacity: 0,
        duration: 0.28,
        ease: 'power2.out'
      });
    }

    if (this.envelopeFlap) {
      tl.call(() => {
        this.envelopeFlap.style.transform = 'rotateX(180deg)';
      }, [], seal ? '-=0.12' : 0);
    }

    tl.to(this.envelopeSealedView, {
      opacity: 0,
      scale: 0.96,
      y: -8,
      duration: 0.42,
      delay: 0.28,
      ease: 'power2.in',
      onComplete: () => {
        this.envelopeSealedView.classList.add('hidden');
        gsap.set(this.envelopeSealedView, { clearProps: 'y' });
        this.letterUnfoldedView.classList.remove('hidden');
        if (this.parchmentSheet) {
          this.parchmentSheet.scrollTop = 0;
        }
      }
    });

    tl.fromTo(
      this.letterUnfoldedView,
      { opacity: 0, y: 28, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 0.65, ease: 'power3.out' }
    );
  }

  openFinalWishAction() {
    if (!this.letterUnfoldedView || !this.finalBirthdayEnding) return;

    gsap.to(this.letterUnfoldedView, {
      opacity: 0,
      y: -14,
      duration: 0.45,
      ease: 'power2.in',
      onComplete: () => {
        this.letterUnfoldedView.classList.add('hidden');
        gsap.set(this.letterUnfoldedView, { clearProps: 'y,opacity' });
        this.finalBirthdayEnding.classList.remove('hidden');
        gsap.fromTo(
          this.finalBirthdayEnding,
          { opacity: 0, y: 24, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.75, ease: 'power3.out' }
        );
      }
    });
  }

  backToLetterAction() {
    if (!this.letterUnfoldedView || !this.finalBirthdayEnding) return;

    gsap.to(this.finalBirthdayEnding, {
      opacity: 0,
      y: 12,
      duration: 0.35,
      ease: 'power2.in',
      onComplete: () => {
        this.finalBirthdayEnding.classList.add('hidden');
        gsap.set(this.finalBirthdayEnding, { clearProps: 'y,opacity' });
        this.letterUnfoldedView.classList.remove('hidden');
        if (this.parchmentSheet) this.parchmentSheet.scrollTop = 0;
        gsap.fromTo(
          this.letterUnfoldedView,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }
        );
      }
    });
  }

  resetAllInteractions() {
    this.chatCh4Animated = false;
    this.chatTimers.forEach(t => clearTimeout(t));
    this.chatTimers = [];
    this.resetPhoneCall(false);
    this.resetVideoCall();
    if (this.candleFlame) this.candleFlame.classList.remove('extinguished');
    if (this.cakeWishBtn) {
      this.cakeWishBtn.innerHTML = `<span>✨ Make a Wish & Blow Candle</span>`;
      this.cakeWishBtn.style.borderColor = '';
    }
    if (this.finalBirthdayEnding) {
      this.finalBirthdayEnding.classList.add('hidden');
    }
    if (this.closeLetterViewBtn) this.closeLetterViewBtn.click();
  }

  openDrawer() {
    if (this.chaptersDrawer) {
      this.chaptersDrawer.classList.add('active');
      this.chaptersDrawer.setAttribute('aria-hidden', 'false');
    }
  }

  closeDrawer() {
    if (this.chaptersDrawer) {
      this.chaptersDrawer.classList.remove('active');
      this.chaptersDrawer.setAttribute('aria-hidden', 'true');
    }
  }
}
