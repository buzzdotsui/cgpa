import './style.css';
import { Chart, registerables } from 'chart.js';
import { GRADE_POINTS, SEMESTER_NAMES, getClassification, gpaClass, gpaColorHex, scoreToGrade } from './data.js';
import { animateValue, initAurora, init3DEffects, initMagneticButtons, initReveal, initParticles, triggerConfetti, pageLoadAnimation } from './effects.js';
import { renderNavbar, renderHero, renderDashboard, renderTabs, renderCourseTable, renderAnalytics, renderProjector, renderFAQ, renderFooter, renderStickyBar, renderTutorial } from './ui.js';

Chart.register(...registerables);

/* ══════════════════════════════════════
   STATE
   ══════════════════════════════════════ */
const STORAGE_KEY = 'futa_cgpa_v2';
let semesters = [];
let activeSem = 0;
let chart = null;

function defaultCourse()   { return { name: '', units: '', score: null, grade: 'A' }; }
function defaultSemester() { return { courses: [defaultCourse(), defaultCourse(), defaultCourse()], gpa: 0, saved: false }; }

function initState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) { try { semesters = JSON.parse(saved); } catch { semesters = []; } }
  if (!semesters.length) semesters = Array.from({ length: 10 }, () => defaultSemester());
  while (semesters.length < 10) semesters.push(defaultSemester());
}

function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(semesters)); }

/* ══════════════════════════════════════
   CALCULATIONS
   ══════════════════════════════════════ */
function calcSemGPA(sem) {
  let totalQP = 0, totalCU = 0;
  sem.courses.forEach(c => {
    const units = parseInt(c.units);
    if (!units || !c.grade) return;
    totalQP += units * GRADE_POINTS[c.grade];
    totalCU += units;
  });
  sem.gpa = totalCU > 0 ? totalQP / totalCU : 0;
  return sem.gpa;
}

function calcCGPA() {
  let totalQP = 0, totalCU = 0;
  semesters.forEach(s => {
    if (!s.saved) return;
    s.courses.forEach(c => {
      const units = parseInt(c.units);
      if (!units || !c.grade) return;
      totalQP += units * GRADE_POINTS[c.grade];
      totalCU += units;
    });
  });
  return totalCU > 0 ? totalQP / totalCU : 0;
}

function getTotalCredits() {
  let t = 0;
  semesters.forEach(s => { if (s.saved) s.courses.forEach(c => { t += parseInt(c.units) || 0; }); });
  return t;
}

function getTotalCourses() {
  let t = 0;
  semesters.forEach(s => { if (s.saved) s.courses.forEach(c => { if (parseInt(c.units)) t++; }); });
  return t;
}

/* ══════════════════════════════════════
   THEME
   ══════════════════════════════════════ */
function getTheme() { return localStorage.getItem('cgpa_theme') || 'dark'; }
function setTheme(t) {
  document.documentElement.setAttribute('data-theme', t);
  localStorage.setItem('cgpa_theme', t);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = t === 'dark' ? '#03060f' : '#f0f4ff';
}

/* ══════════════════════════════════════
   TOAST
   ══════════════════════════════════════ */
function showToast(msg, type = 'success') {
  const colors = { success: 'var(--success)', error: 'var(--danger)', info: 'var(--info)' };
  const icons  = { success: 'check-circle',   error: 'alert-circle',  info: 'info' };
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.style.cssText = 'position:fixed;bottom:96px;right:20px;z-index:9999;display:flex;flex-direction:column;gap:8px';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = 'toast glass-strong';
  toast.style.cssText = `border-radius:var(--radius-md);padding:14px 20px;display:flex;align-items:center;gap:10px;border-left:3px solid ${colors[type]};min-width:270px;max-width:360px`;
  toast.innerHTML = `<i data-lucide="${icons[type]}" style="width:18px;height:18px;color:${colors[type]};flex-shrink:0"></i><span style="font-size:.8125rem;color:var(--text-primary)">${msg}</span>`;
  container.appendChild(toast);
  if (window.lucide) lucide.createIcons({ nodes: [toast] });
  setTimeout(() => { toast.classList.add('out'); setTimeout(() => toast.remove(), 300); }, 3200);
}

/* ══════════════════════════════════════
   CHART
   ══════════════════════════════════════ */
function initChart() {
  const ctx = document.getElementById('gpa-chart');
  if (!ctx) return;
  const saved   = semesters.map((s, i) => s.saved ? { label: SEMESTER_NAMES[i], gpa: s.gpa } : null).filter(Boolean);
  const labels  = saved.map(s => s.label);
  const data    = saved.map(s => s.gpa);
  const isDark  = getTheme() === 'dark';
  const gridColor = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';
  const textColor = isDark ? '#64748b'                : '#94a3b8';

  if (chart) chart.destroy();
  chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: 'GPA',
        data,
        borderColor: '#818cf8',
        backgroundColor: (context) => {
          const g = context.chart.ctx.createLinearGradient(0, 0, 0, 300);
          g.addColorStop(0, 'rgba(129,140,248,0.32)');
          g.addColorStop(1, 'rgba(129,140,248,0.01)');
          return g;
        },
        fill: true, tension: 0.45,
        pointRadius: 6, pointBackgroundColor: '#818cf8',
        pointBorderColor: isDark ? '#03060f' : '#f0f4ff',
        pointBorderWidth: 3, pointHoverRadius: 9, borderWidth: 3,
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: isDark ? '#0d1526' : '#ffffff',
          titleColor:  isDark ? '#f1f5f9' : '#0f172a',
          bodyColor:   isDark ? '#94a3b8'  : '#475569',
          borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
          borderWidth: 1, cornerRadius: 12, padding: 14, displayColors: false,
          callbacks: { label: (c) => `GPA: ${c.parsed.y.toFixed(2)}` }
        }
      },
      scales: {
        y: {
          min: 0, max: 5,
          ticks: { color: textColor, stepSize: 1, font: { family: "'Inter', sans-serif", size: 11 } },
          grid:  { color: gridColor }, border: { display: false }
        },
        x: {
          ticks: { color: textColor, maxRotation: 40, font: { family: "'Inter', sans-serif", size: 11 } },
          grid:  { display: false }, border: { display: false }
        }
      }
    }
  });
}

/* ══════════════════════════════════════
   GRADE DISTRIBUTION
   ══════════════════════════════════════ */
function renderGradeDist(sem) {
  const counts = { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0 };
  let total = 0;
  sem.courses.forEach(c => { if (parseInt(c.units) && c.grade) { counts[c.grade]++; total++; } });
  const colors = { A: 'var(--cls-first)', B: 'var(--cls-upper)', C: 'var(--cls-lower)', D: 'var(--cls-third)', E: 'var(--cls-pass)', F: 'var(--cls-fail)' };
  return Object.entries(counts).map(([g, n]) => {
    const pct = total > 0 ? (n / total) * 100 : 0;
    return `<div style="display:flex;align-items:center;gap:10px;margin-bottom:9px">
      <span style="width:16px;font-size:.72rem;font-weight:800;color:${colors[g]}">${g}</span>
      <div style="flex:1;height:6px;background:var(--border-subtle);border-radius:999px;overflow:hidden"><div style="height:100%;width:${pct}%;background:${colors[g]};border-radius:999px;transition:width .6s ease"></div></div>
      <span style="font-size:.7rem;color:var(--text-muted);width:20px;text-align:right">${n}</span>
    </div>`;
  }).join('');
}

/* ══════════════════════════════════════
   RENDER
   ══════════════════════════════════════ */
function render() {
  const app    = document.getElementById('app');
  const isDark = getTheme() === 'dark';

  semesters.forEach(s => calcSemGPA(s));
  const cgpa         = calcCGPA();
  const totalCredits = getTotalCredits();
  const totalCourses = getTotalCourses();
  const sem          = semesters[activeSem];

  app.innerHTML = `
    ${renderNavbar(isDark)}
    ${renderHero()}
    ${renderDashboard(semesters, cgpa, totalCredits, totalCourses, activeSem)}
    ${renderTabs(semesters, activeSem)}

    <section id="calculator" style="padding:28px 0 0">
      <div class="container">
        <div class="main-grid">
          <!-- Left: Course Table -->
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:18px">
              <div style="display:flex;align-items:center;gap:10px">
                <i data-lucide="edit-3" style="width:18px;height:18px;color:var(--accent)"></i>
                <h2 class="section-title" style="font-size:1.2rem">${SEMESTER_NAMES[activeSem]}</h2>
              </div>
              ${sem.saved
                ? '<span class="badge" style="background:var(--success-bg);color:var(--success);border-color:rgba(52,211,153,0.25)">✓ Saved</span>'
                : '<span class="badge" style="background:var(--warning-bg);color:var(--warning);border-color:rgba(251,191,36,0.25)">Draft</span>'}
            </div>
            <div class="glass" style="border-radius:var(--radius-xl);padding:16px;overflow-x:auto">
              ${renderCourseTable(sem, activeSem)}
            </div>
          </div>

          <!-- Right: Summary + Grade Dist -->
          <div>
            <div class="glass tilt-hover" style="border-radius:var(--radius-xl);padding:26px;margin-bottom:16px">
              <h3 style="font-size:.85rem;font-weight:700;color:var(--text-primary);margin-bottom:18px;letter-spacing:.03em;text-transform:uppercase">Semester Summary</h3>
              <div style="display:flex;flex-direction:column;gap:14px">
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <span style="font-size:.8rem;color:var(--text-muted)">Courses Entered</span>
                  <span style="font-size:.875rem;font-weight:700">${sem.courses.filter(c => parseInt(c.units)).length}</span>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <span style="font-size:.8rem;color:var(--text-muted)">Credit Units</span>
                  <span style="font-size:.875rem;font-weight:700">${sem.courses.reduce((a, c) => a + (parseInt(c.units) || 0), 0)}</span>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <span style="font-size:.8rem;color:var(--text-muted)">Semester GPA</span>
                  <span class="stat-num gpa-num ${gpaClass(sem.gpa)}" style="font-size:1.2rem">${sem.gpa.toFixed(2)}</span>
                </div>
                <div class="prog-track" style="margin-top:2px"><div class="prog-fill" style="width:${(sem.gpa / 5) * 100}%"></div></div>
              </div>
            </div>

            <div class="glass tilt-hover" style="border-radius:var(--radius-xl);padding:26px">
              <h3 style="font-size:.85rem;font-weight:700;color:var(--text-primary);margin-bottom:14px;letter-spacing:.03em;text-transform:uppercase">Grade Distribution</h3>
              ${renderGradeDist(sem)}
            </div>
          </div>
        </div>
      </div>
    </section>

    ${renderStickyBar()}
    ${renderAnalytics()}
    ${renderProjector(semesters)}
    ${renderFAQ()}
    ${renderFooter()}
    ${renderTutorial()}
  `;

  if (window.lucide) lucide.createIcons();
  setTimeout(() => initChart(), 60);
  setTimeout(() => { initReveal(); init3DEffects(); initMagneticButtons(); }, 120);
}

/* ══════════════════════════════════════
   LIVE GPA UPDATE (no full re-render)
   ══════════════════════════════════════ */
function updateLiveGPA() {
  const sem  = semesters[activeSem];
  const cgpa = calcCGPA();
  const cgpaEl = document.getElementById('cgpa-display');
  if (cgpaEl) cgpaEl.textContent = cgpa.toFixed(2);
  const semEl = document.getElementById('sem-gpa-display');
  if (semEl) {
    semEl.textContent = sem.gpa.toFixed(2);
    semEl.className   = `stat-num gpa-num ${gpaClass(sem.gpa)}`;
  }
  const gauge = document.getElementById('gauge-fill');
  if (gauge) {
    const circ = 2 * Math.PI * 54;
    gauge.setAttribute('stroke-dashoffset', circ - (sem.gpa / 5) * circ);
    gauge.setAttribute('stroke', gpaColorHex(sem.gpa));
  }
}

/* ══════════════════════════════════════
   EVENTS
   ══════════════════════════════════════ */
function bindEvents() {
  document.addEventListener('click', (e) => {
    const t = e.target;

    // Theme toggle
    if (t.closest('#theme-toggle')) {
      setTheme(getTheme() === 'dark' ? 'light' : 'dark');
      render(); return;
    }

    // Hamburger
    if (t.closest('#hamburger-btn')) {
      document.getElementById('mobile-nav').classList.toggle('open');
      document.getElementById('nav-overlay').classList.toggle('open');
      t.closest('#hamburger-btn').classList.toggle('open');
      return;
    }

    // Start tutorial
    if (t.closest('#start-tutorial-btn') || t.closest('#mobile-tutorial')) {
      if (document.getElementById('mobile-nav').classList.contains('open')) {
        document.getElementById('mobile-nav').classList.remove('open');
        document.getElementById('nav-overlay').classList.remove('open');
      }
      startTutorialTour(); return;
    }

    // Tutorial Welcome
    if (t.closest('#tw-skip-btn')) {
      localStorage.setItem('futa_cgpa_tutorial_seen', 'true');
      const w = document.getElementById('tutorial-welcome');
      if (w) { w.style.opacity = '0'; setTimeout(() => w.classList.remove('active'), 400); }
      return;
    }
    if (t.closest('#tw-start-btn')) {
      localStorage.setItem('futa_cgpa_tutorial_seen', 'true');
      const w = document.getElementById('tutorial-welcome');
      if (w) { w.style.opacity = '0'; setTimeout(() => w.classList.remove('active'), 400); }
      startTutorialTour(); return;
    }

    // Tutorial tooltip
    if (t.closest('#tt-skip-btn')) { endTutorialTour(); return; }
    if (t.closest('#tt-next-btn')) { nextTutorialStep(); return; }

    // Close mobile nav
    if (t.closest('#nav-overlay') || t.closest('.mobile-link')) {
      document.getElementById('mobile-nav').classList.remove('open');
      document.getElementById('nav-overlay').classList.remove('open');
      const hb = document.getElementById('hamburger-btn');
      if (hb) hb.classList.remove('open');
      if (t.closest('#mobile-export')) { e.preventDefault(); window.print(); }
      return;
    }

    // Semester tabs
    if (t.closest('.sem-tab')) {
      activeSem = parseInt(t.closest('.sem-tab').dataset.sem);
      render(); return;
    }

    // Add course
    if (t.closest('#add-course-btn')) {
      semesters[activeSem].courses.push(defaultCourse());
      saveState(); render(); return;
    }

    // Delete course
    if (t.closest('[data-del]')) {
      const idx = parseInt(t.closest('[data-del]').dataset.del);
      semesters[activeSem].courses.splice(idx, 1);
      if (!semesters[activeSem].courses.length) semesters[activeSem].courses.push(defaultCourse());
      saveState(); render(); return;
    }

    // Save semester
    if (t.closest('#save-sem-btn')) {
      const sem   = semesters[activeSem];
      const valid = sem.courses.some(c => parseInt(c.units) && c.grade);
      if (!valid) { showToast('Add at least one course with units and a grade.', 'error'); return; }
      sem.saved = true;
      calcSemGPA(sem);
      saveState(); render();
      showToast(`${SEMESTER_NAMES[activeSem]} saved! GPA: ${sem.gpa.toFixed(2)}`, 'success');
      if (sem.gpa >= 4.50) triggerConfetti();
      return;
    }

    // Clear semester
    if (t.closest('#clear-sem-btn')) {
      semesters[activeSem] = defaultSemester();
      saveState(); render();
      showToast('Semester cleared', 'info'); return;
    }

    // Export PDF
    if (t.closest('#export-btn') || t.closest('#mobile-export')) {
      const savedSemesters = semesters.filter(s => s.saved);
      if (!savedSemesters.length) {
        showToast('Please save at least one semester before exporting.', 'error'); return;
      }
      const cgpa          = calcCGPA();
      const cls           = getClassification(cgpa);
      const totalCredits  = getTotalCredits();
      const totalCourses  = getTotalCourses();
      let certDiv = document.getElementById('print-certificate');
      if (!certDiv) {
        certDiv = document.createElement('div');
        certDiv.id = 'print-certificate';
        certDiv.className = 'print-only';
        document.body.appendChild(certDiv);
      }
      const date = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
      certDiv.innerHTML = `
        <div style="border:20px solid #818cf8;padding:60px;text-align:center;border-radius:20px;background:#fff;color:#000;box-shadow:inset 0 0 0 8px #fff,inset 0 0 0 13px #818cf8">
          <div style="width:80px;height:80px;margin:0 auto 24px;background:linear-gradient(135deg,#6366f1,#818cf8,#a78bfa);border-radius:50%;display:flex;align-items:center;justify-content:center;-webkit-print-color-adjust:exact;print-color-adjust:exact">
            <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
          </div>
          <h1 style="font-family:'Inter',sans-serif;font-size:3rem;font-weight:800;color:#111827;margin-bottom:8px;text-transform:uppercase;letter-spacing:2px">Official CGPA Certificate</h1>
          <p style="font-size:1.1rem;color:#4b5563;margin-bottom:40px;font-weight:500">Issued by FUTA CGPA Calculator · TESTYTECH</p>
          <p style="font-size:1.4rem;color:#111827;margin-bottom:16px">This is to certify that the student has achieved a Cumulative GPA of</p>
          <h2 style="font-size:5.5rem;font-weight:900;color:#6366f1;margin:16px 0;line-height:1">${cgpa.toFixed(2)}</h2>
          <h3 style="font-size:2.2rem;font-weight:800;color:${cls ? cls.hex : '#6b7280'};margin-bottom:40px;text-transform:uppercase">${cls ? cls.emoji + ' ' + cls.label : 'Unclassified'}</h3>
          <div style="display:flex;justify-content:center;gap:40px;margin-bottom:60px;font-size:1.1rem;color:#374151">
            <div style="border-top:2px solid #e5e7eb;padding-top:10px"><strong>Total Credits:</strong> ${totalCredits}</div>
            <div style="border-top:2px solid #e5e7eb;padding-top:10px"><strong>Total Courses:</strong> ${totalCourses}</div>
            <div style="border-top:2px solid #e5e7eb;padding-top:10px"><strong>Semesters:</strong> ${savedSemesters.length} of 10</div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:60px">
            <div style="text-align:left"><p style="font-size:.9rem;color:#6b7280;margin-bottom:4px">Date of Issue</p><p style="font-size:1.1rem;font-weight:600;color:#111827">${date}</p></div>
            <div style="text-align:right"><div style="width:150px;height:2px;background:#111827;margin-bottom:8px;margin-left:auto"></div><p style="font-size:1.1rem;font-weight:600;color:#111827">FUTA CGPA · TESTYTECH</p></div>
          </div>
        </div>`;
      const nav = document.getElementById('mobile-nav');
      const overlay = document.getElementById('nav-overlay');
      if (nav && overlay) { nav.classList.remove('open'); overlay.classList.remove('open'); }
      setTimeout(() => window.print(), 120);
      return;
    }

    // FAQ toggle
    if (t.closest('.faq-toggle')) {
      const idx  = t.closest('.faq-toggle').dataset.faq;
      const body = document.getElementById(`faq-body-${idx}`);
      const icon = document.getElementById(`faq-icon-${idx}`);
      body.classList.toggle('open');
      if (icon) icon.style.transform = body.classList.contains('open') ? 'rotate(180deg)' : '';
      return;
    }

    // Projector calculate (next-semester projection)
    if (t.closest('#proj-calc-btn')) {
      const targetGPA = parseFloat(document.getElementById('proj-gpa').value);
      const credits   = parseInt(document.getElementById('proj-credits').value);
      if (!targetGPA || !credits || targetGPA > 5 || targetGPA < 0) {
        showToast('Enter valid target GPA (0-5) and credits.', 'error'); return;
      }
      const currentQP  = semesters.reduce((sum, s) => {
        if (!s.saved) return sum;
        return sum + s.courses.reduce((a, c) => a + ((parseInt(c.units) || 0) * GRADE_POINTS[c.grade || 'F']), 0);
      }, 0);
      const currentCU  = getTotalCredits();
      const projectedQP   = currentQP + (targetGPA * credits);
      const projectedCU   = currentCU + credits;
      const projectedCGPA = projectedQP / projectedCU;
      const cls = getClassification(projectedCGPA);
      const result = document.getElementById('proj-result');
      result.className = 'proj-result show';
      result.innerHTML = `
        <div class="highlight-box" style="padding:22px">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">
            <span class="stat-num gradient-text" style="font-size:2.2rem">${projectedCGPA.toFixed(2)}</span>
            ${cls ? `<span class="badge ${cls.cls}" style="background:${cls.color}18;border-color:${cls.color}35">${cls.emoji} ${cls.short}</span>` : ''}
          </div>
          <p style="font-size:.82rem;color:var(--text-secondary)">Projected CGPA if you achieve <strong>${targetGPA.toFixed(2)} GPA</strong> over <strong>${credits} credits</strong> next semester.</p>
        </div>`;
      return;
    }

    // Goal calculator
    if (t.closest('#goal-calc-btn')) {
      const targetCGPA  = parseFloat(document.getElementById('goal-cgpa').value);
      const unitInputs  = document.querySelectorAll('.goal-sem-units');
      let remainingUnits = 0;
      unitInputs.forEach(inp => { remainingUnits += parseInt(inp.value) || 0; });
      if (!targetCGPA || remainingUnits <= 0 || targetCGPA > 5 || targetCGPA < 0) {
        showToast('Enter a valid dream CGPA (0-5) and ensure remaining units > 0.', 'error'); return;
      }
      const currentQP = semesters.reduce((sum, s) => {
        if (!s.saved) return sum;
        return sum + s.courses.reduce((a, c) => a + ((parseInt(c.units) || 0) * GRADE_POINTS[c.grade || 'F']), 0);
      }, 0);
      const currentCU         = getTotalCredits();
      const requiredTotalQP   = targetCGPA * (currentCU + remainingUnits);
      const requiredFutureQP  = requiredTotalQP - currentQP;
      const requiredAverageGPA= requiredFutureQP / remainingUnits;
      const result = document.getElementById('goal-result');
      result.className = 'proj-result show';
      if (requiredAverageGPA > 5.0) {
        result.innerHTML = `<div class="highlight-box" style="padding:22px;background:var(--danger-bg);border-color:var(--danger)">
          <p style="color:var(--danger);font-weight:700;font-size:1.05rem;margin-bottom:6px">⚠️ Mathematically Impossible!</p>
          <p style="font-size:.85rem;color:var(--text-secondary)">You would need a GPA of <strong>${requiredAverageGPA.toFixed(2)}</strong>, which exceeds the 5.0 maximum.</p>
        </div>`;
      } else if (requiredAverageGPA < 0) {
        result.innerHTML = `<div class="highlight-box" style="padding:22px;background:var(--success-bg);border-color:var(--success)">
          <p style="color:var(--success);font-weight:700;font-size:1.05rem;margin-bottom:6px">🎉 Goal Already Secured!</p>
          <p style="font-size:.85rem;color:var(--text-secondary)">Even with a 0.0 GPA, your CGPA won't drop below your target.</p>
        </div>`;
      } else {
        const cls = getClassification(targetCGPA);
        result.innerHTML = `<div class="highlight-box" style="padding:22px">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">
            <span class="stat-num gradient-text" style="font-size:2.2rem">${requiredAverageGPA.toFixed(2)}</span>
            <span class="badge" style="background:var(--success-bg);border:1px solid var(--success);color:var(--success)">Required Avg. GPA</span>
          </div>
          <p style="font-size:.82rem;color:var(--text-secondary)">You need to average <strong>${requiredAverageGPA.toFixed(2)} GPA</strong> across your remaining <strong>${remainingUnits} credit units</strong> to achieve a <strong>${targetCGPA.toFixed(2)} CGPA</strong>${cls ? ' (' + cls.label + ')' : ''}.</p>
        </div>`;
      }
      return;
    }
  });

  // Input changes — live GPA update
  document.addEventListener('input', (e) => {
    const t = e.target;
    if (t.dataset.field !== undefined && t.dataset.ci !== undefined) {
      const ci     = parseInt(t.dataset.ci);
      const field  = t.dataset.field;
      const course = semesters[activeSem].courses[ci];
      if (!course) return;
      if      (field === 'name')  { course.name  = t.value; }
      else if (field === 'units') { course.units = t.value; }
      else if (field === 'score') {
        const v  = parseInt(t.value);
        course.score = isNaN(v) ? null : v;
        course.grade = course.score !== null ? scoreToGrade(course.score) : course.grade;
        document.querySelectorAll(`select[data-ci="${ci}"]`).forEach(s => s.value = course.grade);
      } else if (field === 'grade') { course.grade = t.value; }
      calcSemGPA(semesters[activeSem]);
      saveState();
      updateLiveGPA();
    }
  });

  // Keyboard shortcut: Ctrl+S → Save semester
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
      e.preventDefault();
      document.getElementById('save-sem-btn')?.click();
    }
  });
}

/* ══════════════════════════════════════
   TUTORIAL SYSTEM
   ══════════════════════════════════════ */
const TUTORIAL_STEPS = [
  { id: 'tut-dashboard', emoji: '📊', title: 'Your Dashboard', body: 'This is the <strong>control center</strong>. It shows your live Cumulative GPA, total credit units, total courses, and a gauge for your current semester GPA.' },
  { id: 'calculator',    emoji: '📝', title: 'Grade Calculator', body: 'Add your courses, units, and scores here. We <strong>automatically convert scores to grades</strong>. Click <strong>Save Semester</strong> when done.' },
  { id: 'sem-tabs',      emoji: '📚', title: 'Manage Semesters', body: 'You have <strong>10 semesters</strong> (100L to 500L). Click any tab to switch. Saved semesters show a green glowing dot.' },
  { id: 'tut-analytics', emoji: '📈', title: 'GPA Trend Chart', body: 'Watch your <strong>performance trajectory</strong> over time. Every saved semester appears as a data point on this chart.' },
  { id: 'tut-projector', emoji: '🎯', title: 'CGPA Goal Planner', body: 'Planning for <strong>First Class</strong>? Enter your dream CGPA here to see exactly what average you need in your remaining semesters.' },
];

let tutCurrentStep = 0;
let tutOverlay, tutSpotlight, tutTooltip;

function startTutorialTour() {
  tutCurrentStep = 0;
  tutOverlay   = document.getElementById('tutorial-overlay');
  tutSpotlight = document.getElementById('tutorial-spotlight');
  tutTooltip   = document.getElementById('tutorial-tooltip');
  if (!tutOverlay || !tutSpotlight || !tutTooltip) return;
  tutOverlay.classList.add('active');
  showTutorialStep();
}

function nextTutorialStep() {
  tutCurrentStep++;
  if (tutCurrentStep >= TUTORIAL_STEPS.length) endTutorialTour();
  else showTutorialStep();
}

function endTutorialTour() {
  if (tutOverlay)   tutOverlay.classList.remove('active');
  if (tutSpotlight) { tutSpotlight.style.opacity = '0'; tutSpotlight.style.visibility = 'hidden'; }
  if (tutTooltip)   { tutTooltip.classList.remove('tt-animate'); tutTooltip.classList.add('tt-exit'); }
}

function showTutorialStep() {
  const step   = TUTORIAL_STEPS[tutCurrentStep];
  const target = document.getElementById(step.id);
  if (!target) { nextTutorialStep(); return; }
  target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  setTimeout(() => {
    const rect    = target.getBoundingClientRect();
    const padding = window.innerWidth < 640 ? 6 : 16;
    tutSpotlight.style.opacity    = '1';
    tutSpotlight.style.visibility = 'visible';
    let spotLeft  = rect.left   - padding;
    let spotWidth = rect.width  + padding * 2;
    let spotTop   = rect.top    - padding;
    let spotHeight= rect.height + padding * 2;
    if (spotLeft < 0) { spotWidth += spotLeft; spotLeft = 0; }
    if (spotLeft + spotWidth > window.innerWidth) spotWidth = window.innerWidth - spotLeft;
    tutSpotlight.style.left   = spotLeft   + 'px';
    tutSpotlight.style.width  = spotWidth  + 'px';
    tutSpotlight.style.top    = spotTop    + 'px';
    tutSpotlight.style.height = spotHeight + 'px';
    let dotsHtml = '<div class="tt-dots">';
    for (let i = 0; i < TUTORIAL_STEPS.length; i++) {
      if      (i === tutCurrentStep) dotsHtml += '<div class="tt-dot active"></div>';
      else if (i  <  tutCurrentStep) dotsHtml += '<div class="tt-dot done"></div>';
      else                           dotsHtml += '<div class="tt-dot"></div>';
    }
    dotsHtml += '</div>';
    const isLast = tutCurrentStep === TUTORIAL_STEPS.length - 1;
    tutTooltip.innerHTML = `
      <span class="tt-emoji">${step.emoji}</span>
      <h3 class="tt-title"><span class="tt-step">${tutCurrentStep + 1}</span>${step.title}</h3>
      <p class="tt-body">${step.body}</p>
      <div class="tt-actions">
        ${dotsHtml}
        <div style="display:flex;gap:10px">
          ${!isLast ? '<button id="tt-skip-btn" class="tt-btn tt-btn-skip">Skip</button>' : ''}
          <button id="tt-next-btn" class="tt-btn tt-btn-next">${isLast ? '🎉 Finish' : 'Next →'}</button>
        </div>
      </div>`;
    tutTooltip.classList.remove('tt-exit');
    tutTooltip.classList.add('tt-animate');
    let tooltipWidth = Math.min(380, window.innerWidth - 32);
    let leftPos = rect.left + (rect.width / 2) - (tooltipWidth / 2);
    leftPos = Math.max(16, Math.min(window.innerWidth - tooltipWidth - 16, leftPos));
    tutTooltip.style.left       = leftPos + 'px';
    tutTooltip.style.width      = tooltipWidth + 'px';
    tutTooltip.style.marginTop  = '0';
    tutTooltip.style.marginLeft = '0';
    const spaceBelow = window.innerHeight - rect.bottom;
    const ttHeight   = 240;
    if (spaceBelow > ttHeight + 20) {
      tutTooltip.style.top = (rect.bottom + padding + 14) + 'px';
    } else if (rect.top > ttHeight + 20) {
      tutTooltip.style.top = (rect.top - padding - ttHeight - 14) + 'px';
    } else {
      tutTooltip.style.top        = '50%';
      tutTooltip.style.left       = '50%';
      tutTooltip.style.marginTop  = '-120px';
      tutTooltip.style.marginLeft = -(tooltipWidth / 2) + 'px';
    }
    if (window.lucide) lucide.createIcons();
  }, 420);
}

/* ══════════════════════════════════════
   INIT
   ══════════════════════════════════════ */
function init() {
  document.body.style.overflow = 'hidden';
  setTheme(getTheme());
  initState();
  pageLoadAnimation();

  // Insert canvas elements before #app for aurora & particles
  const auroraCanvas = document.createElement('canvas');
  auroraCanvas.id = 'aurora-canvas';
  document.body.insertBefore(auroraCanvas, document.getElementById('app'));

  const particlesCanvas = document.createElement('canvas');
  particlesCanvas.id = 'particles-canvas';
  document.body.insertBefore(particlesCanvas, document.getElementById('app'));

  render();
  bindEvents();
  initAurora();
  initParticles();

  // Dismiss splash loader after 3s
  setTimeout(() => {
    const loader = document.getElementById('initial-loader');
    if (loader) {
      loader.classList.add('fade-out');
      document.body.style.overflow = '';
      setTimeout(() => loader.remove(), 700);
    }
  }, 3000);

  // Show welcome tour overlay if first visit
  setTimeout(() => {
    if (!localStorage.getItem('futa_cgpa_tutorial_seen')) {
      const w = document.getElementById('tutorial-welcome');
      if (w) w.classList.add('active');
    }
  }, 1000);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
