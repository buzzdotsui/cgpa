import confetti from 'canvas-confetti';

/* ── Smooth number counter ── */
export function animateValue(el, start, end, duration = 800, isFloat = false) {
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

/* ── 3D mouse-tracking tilt + cursor glow ── */
export function init3DEffects() {
  document.addEventListener('mousemove', (e) => {
    document.querySelectorAll('.glass, .glass-md, .glass-strong').forEach(card => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', (e.clientX - r.left) + 'px');
      card.style.setProperty('--mouse-y', (e.clientY - r.top) + 'px');
    });
    document.querySelectorAll('.card-3d, .tilt-hover').forEach(card => {
      const r = card.getBoundingClientRect();
      const hover = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (hover) {
        const cx = r.width / 2, cy = r.height / 2;
        const rx = ((e.clientY - r.top - cy) / cy) * -6;
        const ry = ((e.clientX - r.left - cx) / cx) * 6;
        const s = card.classList.contains('card-3d') ? 1.03 : 1.01;
        card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(${s},${s},${s})`;
      } else {
        card.style.transform = '';
      }
    });
  });
}

/* ── Scroll-triggered reveal ── */
export function initReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('active'); });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
  setTimeout(() => {
    document.querySelectorAll('.reveal').forEach(el => {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('active');
    });
  }, 100);
}

/* ── Floating particles background ── */
export function initParticles() {
  const canvas = document.createElement('canvas');
  canvas.id = 'particles-canvas';
  canvas.style.cssText = 'position:fixed;inset:0;z-index:0;pointer-events:none;opacity:0.4;';
  document.body.prepend(canvas);
  const ctx = canvas.getContext('2d');
  let w, h, particles = [];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const count = Math.min(35, Math.floor(window.innerWidth / 40));
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.5 + 0.5, a: Math.random() * 0.5 + 0.1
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
        : `rgba(99,102,241,${p.a * 0.5})`;
      ctx.fill();
    });
    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = isDark
            ? `rgba(129,140,248,${0.06 * (1 - dist / 120)})`
            : `rgba(99,102,241,${0.04 * (1 - dist / 120)})`;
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
  const end = Date.now() + 3000;
  (function frame() {
    confetti({ particleCount: 4, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#818cf8','#a78bfa','#34d399','#fbbf24'] });
    confetti({ particleCount: 4, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#818cf8','#a78bfa','#34d399','#fbbf24'] });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}

/* ── Page load sequence ── */
export function pageLoadAnimation() {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.6s ease';
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.body.style.opacity = '1';
    });
  });
}
