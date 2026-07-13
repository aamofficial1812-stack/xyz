/* ================================================================
   LEO CLUB — PREMIUM INTERACTIONS & ANIMATIONS
   ================================================================ */

// ─── GSAP SETUP ───────────────────────────────────────────────
gsap.registerPlugin(ScrollTrigger);

// ─── STATE ────────────────────────────────────────────────────
const state = {
  mouseX: 0, mouseY: 0,
  cursorX: 0, cursorY: 0,
  ringX: 0,  ringY: 0,
};

/* ================================================================
   PRELOADER
   ================================================================ */
(function initPreloader() {
  const preloader   = document.getElementById('preloader');
  const lionSvg     = document.getElementById('lionSvg');
  const logoEl      = document.getElementById('preloaderLogo');
  const taglineEl   = document.getElementById('preloaderTagline');
  const canvas      = document.getElementById('preloaderCanvas');
  const ctx         = canvas.getContext('2d');

  // Size canvas
  function resizeCanvas() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resizeCanvas();

  // Particle system
  const particles = [];
  function Particle(x, y) {
    this.x = x; this.y = y;
    this.vx = (Math.random() - 0.5) * 6;
    this.vy = (Math.random() - 0.5) * 6 - 2;
    this.alpha = 1;
    this.size  = Math.random() * 3 + 1;
    this.color = Math.random() > 0.5 ? '#D4AF37' : '#F6E27A';
  }
  Particle.prototype.update = function () {
    this.x += this.vx;
    this.y += this.vy;
    this.vy += 0.12;
    this.alpha -= 0.018;
  };
  Particle.prototype.draw = function () {
    ctx.save();
    ctx.globalAlpha = Math.max(0, this.alpha);
    ctx.fillStyle = this.color;
    ctx.shadowColor = this.color;
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  let animId, burst = false;
  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
      particles[i].update();
      particles[i].draw();
      if (particles[i].alpha <= 0) particles.splice(i, 1);
    }
    animId = requestAnimationFrame(animateParticles);
  }
  animateParticles();

  function spawnBurst() {
    const cx = canvas.width  / 2;
    const cy = canvas.height / 2;
    for (let i = 0; i < 120; i++) {
      particles.push(new Particle(cx + (Math.random()-0.5)*60, cy + (Math.random()-0.5)*60));
    }
  }

  // Animate lion elements
  const tl = gsap.timeline({ delay: 0.3 });

  // Mane reveal
  tl.to('.lion-mane', { opacity: 1, duration: 1.2, ease: 'power2.out' })
    .to('.lion-face', { opacity: 0.9, duration: 0.8, ease: 'power2.out' }, '-=0.6')
    .to(['.lion-eye-l', '.lion-eye-r', '.lion-pupil-l', '.lion-pupil-r', '.lion-nose', '.lion-mouth', '.lion-whisker', '.lion-crown'], {
      opacity: 1, stagger: 0.05, duration: 0.4, ease: 'power2.out'
    }, '-=0.4')
    // Eye glow
    .to(['.eye-glow-l', '.eye-glow-r'], {
      opacity: 0.8, duration: 0.6, ease: 'power2.out',
      yoyo: true, repeat: 2, repeatDelay: 0.1
    }, '-=0.2')
    // Subtle breathe
    .to('#lionSvg', { scale: 1.03, duration: 0.8, ease: 'sine.inOut', yoyo: true, repeat: 1 }, '+=0.2')
    // Logo fade in
    .to(logoEl, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '-=0.4')
    .to(taglineEl, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, '-=0.3')
    // ROAR — screen shake + particle burst
    .add(() => {
      if (!burst) { burst = true; spawnBurst(); }
      gsap.to('.preloader-content', {
        x: '+=8', duration: 0.05, yoyo: true, repeat: 7, ease: 'none'
      });
    }, '+=0.5')
    // Sweep light
    .to('#lionSvg', {
      filter: 'drop-shadow(0 0 40px rgba(212,175,55,0.8))',
      duration: 0.4, ease: 'power2.out'
    }, '-=0.3')
    .to('#lionSvg', {
      filter: 'drop-shadow(0 0 24px rgba(212,175,55,0.3))',
      duration: 0.8, ease: 'power2.inOut'
    })
    // Fade out preloader
    .to(preloader, {
      opacity: 0, duration: 1, ease: 'power2.inOut',
      onComplete() {
        preloader.style.display = 'none';
        cancelAnimationFrame(animId);
        initPage();
      }
    }, '+=0.6');
})();

/* ================================================================
   PAGE INIT (called after preloader)
   ================================================================ */
function initPage() {
  initCursor();
  initNav();
  initHeroCanvas();
  initHeroLion();
  initScrollAnimations();
  initCounters();
  initMagneticButtons();
  initMobileNav();
}

/* ================================================================
   CUSTOM CURSOR
   ================================================================ */
function initCursor() {
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');

  document.addEventListener('mousemove', (e) => {
    state.mouseX = e.clientX;
    state.mouseY = e.clientY;
    gsap.to(dot, { x: e.clientX, y: e.clientY, duration: 0.1, ease: 'none' });
    gsap.to(ring, { x: e.clientX, y: e.clientY, duration: 0.18, ease: 'power2.out' });
  });

  document.addEventListener('mousedown', () => {
    gsap.to(dot, { scale: 0.6, duration: 0.15 });
    gsap.to(ring, { scale: 1.4, duration: 0.2 });
  });
  document.addEventListener('mouseup', () => {
    gsap.to(dot, { scale: 1, duration: 0.2 });
    gsap.to(ring, { scale: 1, duration: 0.25 });
  });

  // Hide on leave, show on enter
  document.addEventListener('mouseleave', () => { dot.style.opacity = 0; ring.style.opacity = 0; });
  document.addEventListener('mouseenter', () => { dot.style.opacity = 1; ring.style.opacity = 1; });
}

/* ================================================================
   NAVIGATION
   ================================================================ */
function initNav() {
  const nav = document.getElementById('mainNav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }, { passive: true });
}

/* ================================================================
   HERO PARTICLE CANVAS
   ================================================================ */
function initHeroCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const sparks = Array.from({ length: 70 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.5 + 0.3,
    vx: (Math.random() - 0.5) * 0.3,
    vy: (Math.random() - 0.5) * 0.3 - 0.1,
    alpha: Math.random() * 0.6 + 0.1,
    da: (Math.random() - 0.5) * 0.008,
  }));

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    sparks.forEach(s => {
      s.x += s.vx; s.y += s.vy;
      s.alpha += s.da;
      if (s.alpha <= 0.05 || s.alpha >= 0.7) s.da *= -1;
      if (s.x < 0) s.x = canvas.width;
      if (s.x > canvas.width) s.x = 0;
      if (s.y < 0) s.y = canvas.height;
      if (s.y > canvas.height) s.y = 0;

      ctx.save();
      ctx.globalAlpha = s.alpha;
      ctx.fillStyle = '#D4AF37';
      ctx.shadowColor = '#D4AF37';
      ctx.shadowBlur = 4;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
    requestAnimationFrame(draw);
  }
  draw();
}

/* ================================================================
   HERO LION MOUSE PARALLAX
   ================================================================ */
function initHeroLion() {
  const wrap = document.getElementById('heroLionWrap');
  if (!wrap) return;

  document.addEventListener('mousemove', (e) => {
    const xPct = (e.clientX / window.innerWidth  - 0.5) * 2;
    const yPct = (e.clientY / window.innerHeight - 0.5) * 2;
    gsap.to(wrap, {
      x: xPct * 14,
      y: yPct * 10,
      rotateY: xPct * 4,
      rotateX: -yPct * 3,
      duration: 1.2,
      ease: 'power2.out',
    });
  });
}

/* ================================================================
   SCROLL ANIMATIONS
   ================================================================ */
function initScrollAnimations() {
  // Generic reveal for all .reveal-* elements
  const revealEls = document.querySelectorAll('.reveal-line, .reveal-word, .reveal-fade, .reveal-up');

  revealEls.forEach((el) => {
    const delay = parseFloat(getComputedStyle(el).getPropertyValue('--delay') || '0') || 0;
    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      onEnter() {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.85,
          delay,
          ease: 'power3.out',
        });
        el.classList.add('revealed');
      },
    });
  });

  // Hero text reveal immediately
  gsap.fromTo('.hero-eyebrow, .hero-title-line, .hero-sub, .hero-actions, .hero-stats', {
    opacity: 0, y: 30,
  }, {
    opacity: 1, y: 0,
    stagger: 0.12,
    duration: 1,
    delay: 0.1,
    ease: 'power3.out',
  });

  // Departments card 3D tilt
  document.querySelectorAll('.dept-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 16;
      const y = ((e.clientY - rect.top)  / rect.height - 0.5) * -16;
      gsap.to(card, { rotateY: x, rotateX: y, duration: 0.4, ease: 'power2.out', transformPerspective: 600 });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.6, ease: 'power2.out' });
    });
  });

  // Team card tilt
  document.querySelectorAll('.team-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 10;
      const y = ((e.clientY - rect.top)  / rect.height - 0.5) * -10;
      gsap.to(card, { rotateY: x, rotateX: y, duration: 0.4, ease: 'power2.out', transformPerspective: 800 });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.5, ease: 'power2.out' });
    });
  });

  // Section parallax
  gsap.utils.toArray('.hero-lion-glow').forEach((el) => {
    gsap.to(el, {
      y: -60,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', scrub: 1.5 },
    });
  });
}

/* ================================================================
   ANIMATED COUNTERS
   ================================================================ */
function initCounters() {
  document.querySelectorAll('.counter').forEach((el) => {
    const target = parseInt(el.dataset.target, 10);
    let started = false;

    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      onEnter() {
        if (started) return;
        started = true;
        gsap.fromTo(el, { innerText: 0 }, {
          innerText: target,
          duration: 2,
          ease: 'power2.out',
          snap: { innerText: 1 },
          onUpdate() {
            el.innerText = Math.round(parseFloat(el.innerText));
          },
        });
      },
    });
  });
}

/* ================================================================
   MAGNETIC BUTTONS
   ================================================================ */
function initMagneticButtons() {
  document.querySelectorAll('.magnetic').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width  / 2;
      const y = e.clientY - rect.top  - rect.height / 2;
      const strength = btn.classList.contains('nav-cta') ? 0.35 : 0.25;
      gsap.to(btn, { x: x * strength, y: y * strength, duration: 0.4, ease: 'power2.out' });
    });
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' });
    });
  });

  // Magnetic cards (dept cards)
  document.querySelectorAll('.magnetic-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width  / 2;
      const y = e.clientY - rect.top  - rect.height / 2;
      gsap.to(card, { x: x * 0.04, y: y * 0.04, duration: 0.5, ease: 'power2.out' });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.5)' });
    });
  });
}

/* ================================================================
   MOBILE NAV
   ================================================================ */
function initMobileNav() {
  const btn   = document.getElementById('navHamburger');
  const links = document.getElementById('navLinks');
  if (!btn || !links) return;

  let open = false;
  btn.addEventListener('click', () => {
    open = !open;
    links.classList.toggle('open', open);
    const spans = btn.querySelectorAll('span');
    if (open) {
      gsap.to(spans[0], { y: 7, rotate: 45, duration: 0.3 });
      gsap.to(spans[1], { opacity: 0, duration: 0.2 });
      gsap.to(spans[2], { y: -7, rotate: -45, duration: 0.3 });
    } else {
      gsap.to(spans[0], { y: 0, rotate: 0, duration: 0.3 });
      gsap.to(spans[1], { opacity: 1, duration: 0.3 });
      gsap.to(spans[2], { y: 0, rotate: 0, duration: 0.3 });
    }
  });

  links.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      open = false;
      links.classList.remove('open');
      const spans = btn.querySelectorAll('span');
      gsap.to(spans[0], { y: 0, rotate: 0, duration: 0.3 });
      gsap.to(spans[1], { opacity: 1, duration: 0.3 });
      gsap.to(spans[2], { y: 0, rotate: 0, duration: 0.3 });
    });
  });
}

/* ================================================================
   SMOOTH ANCHOR SCROLL
   ================================================================ */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ================================================================
   FLOATING ANIMATION FOR AVATAR RINGS
   ================================================================ */
document.querySelectorAll('.team-avatar').forEach((av, i) => {
  gsap.to(av, {
    y: -6,
    duration: 2.5 + i * 0.2,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
    delay: i * 0.15,
  });
});

/* ================================================================
   DEPARTMENT ICON FLOAT
   ================================================================ */
document.querySelectorAll('.dept-icon').forEach((icon, i) => {
  gsap.to(icon, {
    y: -4,
    duration: 3 + i * 0.3,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
    delay: i * 0.2,
  });
});