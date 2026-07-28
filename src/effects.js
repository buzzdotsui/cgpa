import confetti from 'canvas-confetti';

/* ── Smooth number counter ── */
export function animateValue(el, start, end, duration = 900, isFloat = false) {
  if (!el) return;
  let t0 = null;
  const step = (ts) => {
    if (!t0) t0 = ts;
    const p = Math.min((ts - t0) / duration, 1);
    const ease = 1 - Math.pow(1 - p, 4);
    const v = start + ease * (end - start);
    el.textContent = isFloat ? v.toFixed(2) : Math.floor(v);
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = isFloat ? end.toFixed(2) : end;
  };
  requestAnimationFrame(step);
}

/* ── Dynamic aurora background ── */
export function initAurora() {
  const canvas = document.getElementById('aurora-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, mx = 0.5, my = 0.5, tmx = 0.5, tmy = 0.5;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  document.addEventListener('mousemove', (e) => {
    tmx = e.clientX / window.innerWidth;
    tmy = e.clientY / window.innerHeight;
  });

  function draw() {
    // Smooth mouse tracking
    mx += (tmx - mx) * 0.04;
    my += (tmy - my) * 0.04;

    ctx.clearRect(0, 0, w, h);
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';

    if (isDark) {
      // Aurora blob 1 — indigo, follows mouse
      const g1 = ctx.createRadialGradient(mx * w, my * h, 0, mx * w, my * h, w * 0.5);
      g1.addColorStop(0, 'rgba(99,102,241,0.13)');
      g1.addColorStop(0.5,'rgba(99,102,241,0.04)');
      g1.addColorStop(1, 'transparent');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w, h);

      // Aurora blob 2 — violet, top-right
      const g2 = ctx.createRadialGradient(w * 0.85, h * 0.15, 0, w * 0.85, h * 0.15, w * 0.45);
      g2.addColorStop(0, 'rgba(168,85,247,0.10)');
      g2.addColorStop(1, 'transparent');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, w, h);

      // Aurora blob 3 — cyan, bottom-left
      const g3 = ctx.createRadialGradient(w * 0.1, h * 0.85, 0, w * 0.1, h * 0.85, w * 0.4);
      g3.addColorStop(0, 'rgba(6,182,212,0.07)');
      g3.addColorStop(1, 'transparent');
      ctx.fillStyle = g3;
      ctx.fillRect(0, 0, w, h);

      // Aurora blob 4 — emerald, mid-right, inverse of mouse
      const g4 = ctx.createRadialGradient((1 - mx) * w, (1 - my) * h, 0, (1 - mx) * w, (1 - my) * h, w * 0.38);
      g4.addColorStop(0, 'rgba(16,185,129,0.06)');
      g4.addColorStop(1, 'transparent');
      ctx.fillStyle = g4;
      ctx.fillRect(0, 0, w, h);
    } else {
      // Light mode — subtler
      const g1 = ctx.createRadialGradient(mx * w, my * h, 0, mx * w, my * h, w * 0.5);
      g1.addColorStop(0, 'rgba(99,102,241,0.06)');
      g1.addColorStop(1, 'transparent');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w, h);

      const g2 = ctx.createRadialGradient(w * 0.8, h * 0.1, 0, w * 0.8, h * 0.1, w * 0.4);
      g2.addColorStop(0, 'rgba(168,85,247,0.04)');
      g2.addColorStop(1, 'transparent');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, w, h);
    }

    requestAnimationFrame(draw);
  }
  draw();
}

/* ── 3D mouse-tracking tilt + cursor glow ── */
export function init3DEffects() {
  document.addEventListener('mousemove', (e) => {
    document.querySelectorAll('.glass, .glass-md, .glass-strong').forEach(card => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', (e.clientX - r.left) + 'px');
      card.style.setProperty('--mouse-y', (e.clientY - r.top)  + 'px');
    });
    document.querySelectorAll('.card-3d, .tilt-hover').forEach(card => {
      const r = card.getBoundingClientRect();
      const hover = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (hover) {
        const cx = r.width / 2, cy = r.height / 2;
        const rx = ((e.clientY - r.top  - cy) / cy) * -7;
        const ry = ((e.clientX - r.left - cx) / cx) * 7;
        const s  = card.classList.contains('card-3d') ? 1.035 : 1.015;
        card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(${s},${s},${s})`;
      } else {
        card.style.transform = '';
      }
    });
  });
}

/* ── Magnetic buttons ── */
export function initMagneticButtons() {
  document.addEventListener('mousemove', (e) => {
    document.querySelectorAll('.btn-primary').forEach(btn => {
      const r   = btn.getBoundingClientRect();
      const pad = 40;
      if (
        e.clientX >= r.left - pad && e.clientX <= r.right + pad &&
        e.clientY >= r.top  - pad && e.clientY <= r.bottom + pad
      ) {
        const cx = r.left + r.width  / 2;
        const cy = r.top  + r.height / 2;
        const dx = (e.clientX - cx) * 0.22;
        const dy = (e.clientY - cy) * 0.22;
        btn.style.transform = `translateY(-3px) scale(1.02) translate(${dx}px,${dy}px)`;
      } else {
        btn.style.transform = '';
      }
    });
  });
}

/* ── Scroll-triggered reveal ── */
export function initReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('active');
        // Also trigger stagger children
        e.target.querySelectorAll('.stagger').forEach(s => s.classList.add('active'));
      }
    });
  }, { threshold: 0.07, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
  // Also trigger visible ones immediately
  setTimeout(() => {
    document.querySelectorAll('.reveal').forEach(el => {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('active');
    });
  }, 100);
}

/* ── Floating particles background ── */
export function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, particles = [];

  function resize() {
    w = canvas.width  = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', () => { resize(); });

  const count = Math.min(40, Math.floor(window.innerWidth / 38));
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28,
      r: Math.random() * 1.8 + 0.4, a: Math.random() * 0.45 + 0.08
    });
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = isDark
        ? `rgba(129,140,248,${p.a})`
        : `rgba(99,102,241,${p.a * 0.4})`;
      ctx.fill();
    });
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx   = particles[i].x - particles[j].x;
        const dy   = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = isDark
            ? `rgba(129,140,248,${0.07 * (1 - dist / 130)})`
            : `rgba(99,102,241,${0.04 * (1 - dist / 130)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
}

/* ── Confetti celebration ── */
export function triggerConfetti() {
  const end = Date.now() + 3200;
  (function frame() {
    confetti({ particleCount: 5, angle: 60,  spread: 55, origin: { x: 0 }, colors: ['#818cf8','#a78bfa','#34d399','#fbbf24','#f472b6'] });
    confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#818cf8','#a78bfa','#34d399','#fbbf24','#f472b6'] });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}

/* ── Page load sequence ── */
export function pageLoadAnimation() {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.65s ease';
  requestAnimationFrame(() => {
    requestAnimationFrame(() => { document.body.style.opacity = '1'; });
  });
}
