import './style.css';
import { Chart, registerables } from 'chart.js';
import { GRADE_POINTS, SEMESTER_NAMES, getClassification, gpaClass, gpaColorHex, scoreToGrade } from './data.js';
import { animateValue, init3DEffects, initReveal, initParticles, triggerConfetti, pageLoadAnimation } from './effects.js';
import { renderNavbar, renderDashboard, renderTabs, renderCourseTable, renderAnalytics, renderProjector, renderFAQ, renderFooter, renderStickyBar, renderTutorial } from './ui.js';

Chart.register(...registerables);

/* ══════════════════════════════════════
   STATE
   ══════════════════════════════════════ */
const STORAGE_KEY = 'futa_cgpa_v2';
let semesters = [];
let activeSem = 0;
let chart = null;

function defaultCourse() { return { name: '', units: '', score: null, grade: 'A' }; }
function defaultSemester() { return { courses: [defaultCourse(), defaultCourse(), defaultCourse()], gpa: 0, saved: false }; }

function initState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try { semesters = JSON.parse(saved); } catch { semesters = []; }
  }
  if (!semesters.length) {
    semesters = Array.from({ length: 10 }, () => defaultSemester());
  }
  // Ensure all 10 semesters exist
  while (semesters.length < 10) semesters.push(defaultSemester());
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(semesters));
}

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
  if (meta) meta.content = t === 'dark' ? '#080c16' : '#f0f4f8';
}

/* ══════════════════════════════════════
   TOAST
   ══════════════════════════════════════ */
function showToast(msg, type = 'success') {
  const colors = { success: 'var(--success)', error: 'var(--danger)', info: 'var(--info)' };
  const icons = { success: 'check-circle', error: 'alert-circle', info: 'info' };
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.style.cssText = 'position:fixed;bottom:90px;right:20px;z-index:9999;display:flex;flex-direction:column;gap:8px';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = 'toast glass-strong';
  toast.style.cssText = `border-radius:var(--radius-md);padding:14px 20px;display:flex;align-items:center;gap:10px;border-left:3px solid ${colors[type]};min-width:260px;max-width:360px`;
  toast.innerHTML = `<i data-lucide="${icons[type]}" style="width:18px;height:18px;color:${colors[type]};flex-shrink:0"></i><span style="font-size:.8125rem;color:var(--text-primary)">${msg}</span>`;
  container.appendChild(toast);
  if (window.lucide) lucide.createIcons({ nodes: [toast] });
  setTimeout(() => { toast.classList.add('out'); setTimeout(() => toast.remove(), 300); }, 3000);
}

/* ══════════════════════════════════════
   CHART
   ══════════════════════════════════════ */
function initChart() {
  const ctx = document.getElementById('gpa-chart');
  if (!ctx) return;
  const saved = semesters.map((s, i) => s.saved ? { label: SEMESTER_NAMES[i], gpa: s.gpa } : null).filter(Boolean);
  const labels = saved.map(s => s.label);
  const data = saved.map(s => s.gpa);

  const isDark = getTheme() === 'dark';
  const gridColor = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)';
  const textColor = isDark ? '#94a3b8' : '#64748b';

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
          const g = context.chart.ctx.createLinearGradient(0, 0, 0, 280);
          g.addColorStop(0, 'rgba(129,140,248,0.3)');
          g.addColorStop(1, 'rgba(129,140,248,0.01)');
          return g;
        },
        fill: true,
        tension: 0.4,
        pointRadius: 5,
        pointBackgroundColor: '#818cf8',
        pointBorderColor: isDark ? '#080c16' : '#f0f4f8',
        pointBorderWidth: 2,
        pointHoverRadius: 8,
        borderWidth: 3,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: isDark ? '#1e293b' : '#ffffff',
          titleColor: isDark ? '#f1f5f9' : '#0f172a',
          bodyColor: isDark ? '#94a3b8' : '#475569',
          borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
          borderWidth: 1,
          cornerRadius: 10,
          padding: 12,
          displayColors: false,
          callbacks: { label: (c) => `GPA: ${c.parsed.y.toFixed(2)}` }
        }
      },
      scales: {
        y: { min: 0, max: 5, ticks: { color: textColor, stepSize: 1 }, grid: { color: gridColor }, border: { display: false } },
        x: { ticks: { color: textColor, maxRotation: 45 }, grid: { display: false }, border: { display: false } }
      }
    }
  });
}

/* ══════════════════════════════════════
   RENDER
   ══════════════════════════════════════ */
function render() {
  const app = document.getElementById('app');
  const isDark = getTheme() === 'dark';

  // Recalculate
  semesters.forEach(s => calcSemGPA(s));
  const cgpa = calcCGPA();
  const totalCredits = getTotalCredits();
  const totalCourses = getTotalCourses();
  const sem = semesters[activeSem];

  app.innerHTML = `
    ${renderNavbar(isDark)}
    ${renderDashboard(semesters, cgpa, totalCredits, totalCourses, activeSem)}
    ${renderTabs(semesters, activeSem)}
    <section id="calculator" style="padding:20px 0 0">
      <div class="container">
        <div class="main-grid">
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
              <div style="display:flex;align-items:center;gap:10px">
                <i data-lucide="edit-3" style="width:18px;height:18px;color:var(--accent)"></i>
                <h2 class="section-title">${SEMESTER_NAMES[activeSem]}</h2>
              </div>
              ${sem.saved ? '<span class="badge" style="background:var(--success-bg);color:var(--success);border:1px solid rgba(52,211,153,0.2)">✓ Saved</span>' : '<span class="badge" style="background:var(--warning-bg);color:var(--warning);border:1px solid rgba(251,191,36,0.2)">Draft</span>'}
            </div>
            <div class="glass" style="border-radius:var(--radius-xl);padding:16px;overflow-x:auto">
              ${renderCourseTable(sem, activeSem)}
            </div>
          </div>
          <div>
            <div class="glass tilt-hover" style="border-radius:var(--radius-xl);padding:24px;margin-bottom:16px">
              <h3 style="font-size:.9rem;font-weight:600;color:var(--text-primary);margin-bottom:16px">Semester Summary</h3>
              <div style="display:flex;flex-direction:column;gap:12px">
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <span style="font-size:.8rem;color:var(--text-muted)">Courses</span>
                  <span style="font-size:.875rem;font-weight:600">${sem.courses.filter(c=>parseInt(c.units)).length}</span>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <span style="font-size:.8rem;color:var(--text-muted)">Credit Units</span>
                  <span style="font-size:.875rem;font-weight:600">${sem.courses.reduce((a,c)=>a+(parseInt(c.units)||0),0)}</span>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <span style="font-size:.8rem;color:var(--text-muted)">Semester GPA</span>
                  <span class="stat-num gpa-num ${gpaClass(sem.gpa)}" style="font-size:1.1rem">${sem.gpa.toFixed(2)}</span>
                </div>
                <div class="prog-track" style="margin-top:4px"><div class="prog-fill" style="width:${(sem.gpa/5)*100}%"></div></div>
              </div>
            </div>
            <div class="glass tilt-hover" style="border-radius:var(--radius-xl);padding:24px">
              <h3 style="font-size:.9rem;font-weight:600;color:var(--text-primary);margin-bottom:12px">Grade Distribution</h3>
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

  // Init Lucide icons
  if (window.lucide) lucide.createIcons();
  // Init chart
  setTimeout(() => initChart(), 50);
  // Init effects
  setTimeout(() => { initReveal(); init3DEffects(); }, 100);
}

function renderGradeDist(sem) {
  const counts = { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0 };
  let total = 0;
  sem.courses.forEach(c => { if (parseInt(c.units) && c.grade) { counts[c.grade]++; total++; } });
  const colors = { A: 'var(--cls-first)', B: 'var(--cls-upper)', C: 'var(--cls-lower)', D: 'var(--cls-third)', E: 'var(--cls-pass)', F: 'var(--cls-fail)' };
  return Object.entries(counts).map(([g, n]) => {
    const pct = total > 0 ? (n / total) * 100 : 0;
    return `<div style="display:flex;align-items:center;gap:10px;margin-bottom:8px">
      <span style="width:16px;font-size:.75rem;font-weight:700;color:${colors[g]}">${g}</span>
      <div style="flex:1;height:6px;background:var(--border-subtle);border-radius:999px;overflow:hidden"><div style="height:100%;width:${pct}%;background:${colors[g]};border-radius:999px;transition:width .5s"></div></div>
      <span style="font-size:.7rem;color:var(--text-muted);width:20px;text-align:right">${n}</span>
    </div>`;
  }).join('');
}

/* ══════════════════════════════════════
   EVENT HANDLERS
   ══════════════════════════════════════ */
function bindEvents() {
  document.addEventListener('click', (e) => {
    const t = e.target;

    // Theme toggle
    if (t.closest('#theme-toggle')) {
      const newTheme = getTheme() === 'dark' ? 'light' : 'dark';
      setTheme(newTheme);
      render();
      return;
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
      startTutorialTour();
      return;
    }

    // Tutorial Welcome Overlay Actions
    if (t.closest('#tw-skip-btn')) {
      localStorage.setItem('futa_cgpa_tutorial_seen', 'true');
      const w = document.getElementById('tutorial-welcome');
      if (w) { w.style.opacity = '0'; setTimeout(()=>w.classList.remove('active'), 400); }
      return;
    }
    if (t.closest('#tw-start-btn')) {
      localStorage.setItem('futa_cgpa_tutorial_seen', 'true');
      const w = document.getElementById('tutorial-welcome');
      if (w) { w.style.opacity = '0'; setTimeout(()=>w.classList.remove('active'), 400); }
      startTutorialTour();
      return;
    }

    // Tutorial Tooltip Actions
    if (t.closest('#tt-skip-btn')) {
      endTutorialTour();
      return;
    }
    if (t.closest('#tt-next-btn')) {
      nextTutorialStep();
      return;
    }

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
      render();
      return;
    }

    // Add course
    if (t.closest('#add-course-btn')) {
      semesters[activeSem].courses.push(defaultCourse());
      saveState();
      render();
      return;
    }

    // Delete course
    if (t.closest('[data-del]')) {
      const idx = parseInt(t.closest('[data-del]').dataset.del);
      semesters[activeSem].courses.splice(idx, 1);
      if (!semesters[activeSem].courses.length) semesters[activeSem].courses.push(defaultCourse());
      saveState();
      render();
      return;
    }

    // Save semester
    if (t.closest('#save-sem-btn')) {
      const sem = semesters[activeSem];
      const valid = sem.courses.some(c => parseInt(c.units) && c.grade);
      if (!valid) { showToast('Add at least one course with units and a grade.', 'error'); return; }
      sem.saved = true;
      calcSemGPA(sem);
      saveState();
      render();
      showToast(`${SEMESTER_NAMES[activeSem]} saved! GPA: ${sem.gpa.toFixed(2)}`, 'success');
      if (sem.gpa >= 4.50) triggerConfetti();
      return;
    }

    // Clear semester
    if (t.closest('#clear-sem-btn')) {
      semesters[activeSem] = defaultSemester();
      saveState();
      render();
      showToast('Semester cleared', 'info');
      return;
    }

    // Export
    if (t.closest('#export-btn') || t.closest('#mobile-export')) {
      const savedSemesters = semesters.filter(s => s.saved);
      if (savedSemesters.length === 0) {
        showToast('Please save at least one semester before exporting.', 'error');
        return;
      }
      
      const cgpa = calcCGPA();
      const cls = getClassification(cgpa);
      const totalCredits = getTotalCredits();
      const totalCourses = getTotalCourses();
      
      let certDiv = document.getElementById('print-certificate');
      if (!certDiv) {
        certDiv = document.createElement('div');
        certDiv.id = 'print-certificate';
        certDiv.className = 'print-only';
        document.body.appendChild(certDiv);
      }
      
      const date = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
      
      certDiv.innerHTML = `
        <div style="border: 20px solid var(--accent); padding: 60px; text-align: center; border-radius: 20px; background: #fff; color: #000; box-shadow: inset 0 0 0 10px #fff, inset 0 0 0 15px var(--accent-glow);">
          <div style="width: 80px; height: 80px; margin: 0 auto 20px; background: var(--accent); border-radius: 50%; display: flex; align-items: center; justify-content: center; -webkit-print-color-adjust: exact; print-color-adjust: exact;">
            <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
          </div>
          <h1 style="font-family: 'Inter', sans-serif; font-size: 3.5rem; font-weight: 800; color: #111827; margin-bottom: 10px; text-transform: uppercase; letter-spacing: 2px;">Official CGPA Certificate</h1>
          <p style="font-size: 1.2rem; color: #4b5563; margin-bottom: 40px; font-weight: 500;">Issued by FUTA CGPA Calculator</p>
          
          <p style="font-size: 1.5rem; color: #111827; margin-bottom: 20px;">This is to certify that the user has achieved a Cumulative Grade Point Average of</p>
          <h2 style="font-size: 6rem; font-weight: 900; color: var(--accent); margin: 20px 0; line-height: 1;">${cgpa.toFixed(2)}</h2>
          <h3 style="font-size: 2.5rem; font-weight: 800; color: ${cls ? cls.hex : '#6b7280'}; margin-bottom: 40px; text-transform: uppercase;">${cls ? cls.label : 'Unclassified'}</h3>
          
          <div style="display: flex; justify-content: center; gap: 40px; margin-bottom: 60px; font-size: 1.2rem; color: #374151;">
            <div style="border-top: 2px solid #e5e7eb; padding-top: 10px;"><strong>Total Credits:</strong> ${totalCredits}</div>
            <div style="border-top: 2px solid #e5e7eb; padding-top: 10px;"><strong>Total Courses:</strong> ${totalCourses}</div>
            <div style="border-top: 2px solid #e5e7eb; padding-top: 10px;"><strong>Semesters Completed:</strong> ${savedSemesters.length}</div>
          </div>
          
          <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-top: 60px;">
            <div style="text-align: left;">
              <p style="font-size: 1rem; color: #6b7280; margin-bottom: 5px;">Date of Issue</p>
              <p style="font-size: 1.2rem; font-weight: 600; color: #111827;">${date}</p>
            </div>
            <div style="text-align: right;">
              <div style="width: 150px; height: 2px; background: #111827; margin-bottom: 10px; margin-left: auto;"></div>
              <p style="font-size: 1.2rem; font-weight: 600; color: #111827;">FUTA CGPA System</p>
            </div>
          </div>
        </div>
      `;
      
      const nav = document.getElementById('mobile-nav');
      const overlay = document.getElementById('nav-overlay');
      if (nav && overlay) {
        nav.classList.remove('open');
        overlay.classList.remove('open');
      }

      setTimeout(() => window.print(), 100);
      return;
    }

    // FAQ toggle
    if (t.closest('.faq-toggle')) {
      const idx = t.closest('.faq-toggle').dataset.faq;
      const body = document.getElementById(`faq-body-${idx}`);
      const icon = document.getElementById(`faq-icon-${idx}`);
      body.classList.toggle('open');
      if (icon) icon.style.transform = body.classList.contains('open') ? 'rotate(180deg)' : '';
      return;
    }

    // Projector calculate
    if (t.closest('#proj-calc-btn')) {
      const targetGPA = parseFloat(document.getElementById('proj-gpa').value);
      const credits = parseInt(document.getElementById('proj-credits').value);
      if (!targetGPA || !credits || targetGPA > 5 || targetGPA < 0) {
        showToast('Enter valid target GPA (0-5) and credits.', 'error');
        return;
      }
      const currentQP = semesters.reduce((sum, s) => {
        if (!s.saved) return sum;
        return sum + s.courses.reduce((a, c) => a + ((parseInt(c.units) || 0) * GRADE_POINTS[c.grade || 'F']), 0);
      }, 0);
      const currentCU = getTotalCredits();
      const projectedQP = currentQP + (targetGPA * credits);
      const projectedCU = currentCU + credits;
      const projectedCGPA = projectedQP / projectedCU;
      const cls = getClassification(projectedCGPA);
      const result = document.getElementById('proj-result');
      result.className = 'proj-result show';
      result.innerHTML = `
        <div class="highlight-box" style="padding:20px">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px">
            <span class="stat-num gradient-text" style="font-size:2rem">${projectedCGPA.toFixed(2)}</span>
            ${cls ? `<span class="badge ${cls.cls}" style="background:${cls.color}15;border:1px solid ${cls.color}30">${cls.short}</span>` : ''}
          </div>
          <p style="font-size:.8rem;color:var(--text-secondary)">Projected CGPA if you achieve ${targetGPA.toFixed(2)} over ${credits} credits next semester.</p>
        </div>`;
      return;
    }

    // Goal calculate
    if (t.closest('#goal-calc-btn')) {
      const targetCGPA = parseFloat(document.getElementById('goal-cgpa').value);
      
      // Calculate remaining units from all dynamic inputs
      const unitInputs = document.querySelectorAll('.goal-sem-units');
      let remainingUnits = 0;
      unitInputs.forEach(input => {
        remainingUnits += parseInt(input.value) || 0;
      });

      if (!targetCGPA || remainingUnits <= 0 || targetCGPA > 5 || targetCGPA < 0) {
        showToast('Enter valid dream CGPA (0-5) and ensure remaining units are greater than 0.', 'error');
        return;
      }
      
      const currentQP = semesters.reduce((sum, s) => {
        if (!s.saved) return sum;
        return sum + s.courses.reduce((a, c) => a + ((parseInt(c.units) || 0) * GRADE_POINTS[c.grade || 'F']), 0);
      }, 0);
      const currentCU = getTotalCredits();
      
      const requiredTotalQP = targetCGPA * (currentCU + remainingUnits);
      const requiredFutureQP = requiredTotalQP - currentQP;
      const requiredAverageGPA = requiredFutureQP / remainingUnits;
      
      const result = document.getElementById('goal-result');
      result.className = 'proj-result show';
      
      if (requiredAverageGPA > 5.0) {
        result.innerHTML = `
          <div class="highlight-box" style="padding:20px;background:var(--danger-bg);border-color:var(--danger)">
            <p style="color:var(--danger);font-weight:600;font-size:1.1rem;margin-bottom:4px">Mathematically Impossible!</p>
            <p style="font-size:0.85rem;color:var(--text-secondary)">You would need a GPA of <strong>${requiredAverageGPA.toFixed(2)}</strong>, which is above the 5.0 maximum.</p>
          </div>`;
      } else if (requiredAverageGPA < 0) {
        result.innerHTML = `
          <div class="highlight-box" style="padding:20px;background:var(--success-bg);border-color:var(--success)">
            <p style="color:var(--success);font-weight:600;font-size:1.1rem;margin-bottom:4px">Goal Already Secured!</p>
            <p style="font-size:0.85rem;color:var(--text-secondary)">Even if you fail everything (0.0 GPA), your CGPA will not drop below your target.</p>
          </div>`;
      } else {
        result.innerHTML = `
          <div class="highlight-box" style="padding:20px">
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px">
              <span class="stat-num gradient-text" style="font-size:2rem">${requiredAverageGPA.toFixed(2)}</span>
              <span class="badge" style="background:var(--success-bg);border:1px solid var(--success);color:var(--success)">Required GPA</span>
            </div>
            <p style="font-size:.8rem;color:var(--text-secondary)">You need to average exactly <strong>${requiredAverageGPA.toFixed(2)} GPA</strong> across your remaining ${remainingUnits} units to achieve a ${targetCGPA.toFixed(2)} CGPA.</p>
          </div>`;
      }
      return;
    }
  });

  // Input changes (event delegation)
  document.addEventListener('input', (e) => {
    const t = e.target;
    if (t.dataset.field !== undefined && t.dataset.ci !== undefined) {
      const ci = parseInt(t.dataset.ci);
      const field = t.dataset.field;
      const course = semesters[activeSem].courses[ci];
      if (!course) return;
      if (field === 'name') course.name = t.value;
      else if (field === 'units') course.units = t.value;
      else if (field === 'score') {
        const v = parseInt(t.value);
        course.score = isNaN(v) ? null : v;
        course.grade = course.score !== null ? scoreToGrade(course.score) : course.grade;
        // Update the grade select
        const selects = document.querySelectorAll(`select[data-ci="${ci}"]`);
        selects.forEach(s => s.value = course.grade);
      } else if (field === 'grade') {
        course.grade = t.value;
      }
      // Live GPA update
      calcSemGPA(semesters[activeSem]);
      saveState();
      updateLiveGPA();
    }
  });
}

function updateLiveGPA() {
  const sem = semesters[activeSem];
  const cgpa = calcCGPA();
  // Update displays without full re-render
  const cgpaEl = document.getElementById('cgpa-display');
  if (cgpaEl) cgpaEl.textContent = cgpa.toFixed(2);
  const semEl = document.getElementById('sem-gpa-display');
  if (semEl) {
    semEl.textContent = sem.gpa.toFixed(2);
    semEl.className = `stat-num gpa-num ${gpaClass(sem.gpa)}`;
  }
  // Update gauge
  const gauge = document.getElementById('gauge-fill');
  if (gauge) {
    const circ = 2 * Math.PI * 54;
    gauge.setAttribute('stroke-dashoffset', circ - (sem.gpa / 5) * circ);
    gauge.setAttribute('stroke', gpaColorHex(sem.gpa));
  }
}

/* ══════════════════════════════════════
   TUTORIAL SYSTEM
   ══════════════════════════════════════ */
const TUTORIAL_STEPS = [
  { id: 'tut-dashboard', emoji: '📊', title: 'The Dashboard', body: 'This tracks your <strong>Cumulative GPA (CGPA)</strong> across all your semesters. You can also see your total units and total courses at a glance.' },
  { id: 'calculator', emoji: '📝', title: 'Grade Calculator', body: 'Add your courses, units, and scores here. We automatically convert scores to grades. Click the <strong>Save Semester</strong> button below when you are done.' },
  { id: 'sem-tabs', emoji: '📚', title: 'Manage Semesters', body: 'You have 10 semesters (100L to 500L). Click on any tab to switch to that semester. Saved semesters have a green dot.' },
  { id: 'tut-analytics', emoji: '📈', title: 'Semester Trends', body: 'Watch your performance over time! This chart visualizes your GPA trajectory as you progress through university.' },
  { id: 'tut-projector', emoji: '🎯', title: 'GPA Projector', body: 'Planning for a First Class? Enter a target GPA and credit units here to see exactly how it will affect your overall CGPA.' }
];

let tutCurrentStep = 0;
let tutOverlay, tutSpotlight, tutTooltip;

function startTutorialTour() {
  tutCurrentStep = 0;
  tutOverlay = document.getElementById('tutorial-overlay');
  tutSpotlight = document.getElementById('tutorial-spotlight');
  tutTooltip = document.getElementById('tutorial-tooltip');
  
  if(!tutOverlay || !tutSpotlight || !tutTooltip) return;

  tutOverlay.classList.add('active');
  showTutorialStep();
}

function nextTutorialStep() {
  tutCurrentStep++;
  if (tutCurrentStep >= TUTORIAL_STEPS.length) {
    endTutorialTour();
  } else {
    showTutorialStep();
  }
}

function endTutorialTour() {
  if(tutOverlay) tutOverlay.classList.remove('active');
  if(tutSpotlight) {
    tutSpotlight.style.opacity = '0';
    tutSpotlight.style.visibility = 'hidden';
  }
  if(tutTooltip) {
    tutTooltip.classList.remove('tt-animate');
    tutTooltip.classList.add('tt-exit');
  }
}

function showTutorialStep() {
  const step = TUTORIAL_STEPS[tutCurrentStep];
  const target = document.getElementById(step.id);
  
  if (!target) { nextTutorialStep(); return; }

  // Scroll to target smoothly
  target.scrollIntoView({ behavior: 'smooth', block: 'center' });

    setTimeout(() => {
    const rect = target.getBoundingClientRect();
    const padding = window.innerWidth < 640 ? 6 : 16;
    
    // Position Spotlight, keeping it within bounds
    tutSpotlight.style.opacity = '1';
    tutSpotlight.style.visibility = 'visible';
    
    let spotLeft = rect.left - padding;
    let spotWidth = rect.width + padding * 2;
    let spotTop = rect.top - padding;
    let spotHeight = rect.height + padding * 2;
    
    // Prevent horizontal overflow
    if (spotLeft < 0) {
      spotWidth += spotLeft; // Reduce width by overflow amount
      spotLeft = 0;
    }
    if (spotLeft + spotWidth > window.innerWidth) {
      spotWidth = window.innerWidth - spotLeft;
    }
    
    tutSpotlight.style.left = spotLeft + 'px';
    tutSpotlight.style.width = spotWidth + 'px';
    tutSpotlight.style.top = spotTop + 'px';
    tutSpotlight.style.height = spotHeight + 'px';

    // Build Tooltip HTML
    let dotsHtml = '<div class="tt-dots">';
    for(let i=0; i<TUTORIAL_STEPS.length; i++) {
      if(i === tutCurrentStep) dotsHtml += '<div class="tt-dot active"></div>';
      else if(i < tutCurrentStep) dotsHtml += '<div class="tt-dot done"></div>';
      else dotsHtml += '<div class="tt-dot"></div>';
    }
    dotsHtml += '</div>';

    const isLast = tutCurrentStep === TUTORIAL_STEPS.length - 1;
    
    tutTooltip.innerHTML = `
      <span class="tt-emoji">${step.emoji}</span>
      <h3 class="tt-title"><span class="tt-step">${tutCurrentStep + 1}</span> ${step.title}</h3>
      <p class="tt-body">${step.body}</p>
      <div class="tt-actions">
        ${dotsHtml}
        <div style="display:flex; gap:12px">
          ${!isLast ? '<button id="tt-skip-btn" class="tt-btn tt-btn-skip">Skip</button>' : ''}
          <button id="tt-next-btn" class="tt-btn tt-btn-next">${isLast ? 'Finish Tour' : 'Next'}</button>
        </div>
      </div>
    `;

    // Position Tooltip
    tutTooltip.classList.remove('tt-exit');
    tutTooltip.classList.add('tt-animate');
    
    // Horizontally center with target
    let tooltipWidth = Math.min(380, window.innerWidth - 32);
    let leftPos = rect.left + (rect.width / 2) - (tooltipWidth / 2);
    // Keep it within screen bounds
    leftPos = Math.max(16, Math.min(window.innerWidth - tooltipWidth - 16, leftPos));
    tutTooltip.style.left = leftPos + 'px';
    
    // Clear any previous centering margins
    tutTooltip.style.marginTop = '0px';
    tutTooltip.style.marginLeft = '0px';

    // Attempt to position it below or above the target
    const spaceBelow = window.innerHeight - rect.bottom;
    const ttHeight = 220; // approximate
    
    if (spaceBelow > ttHeight + 20) {
      // Put below
      tutTooltip.style.top = (rect.bottom + padding + 15) + 'px';
    } else if (rect.top > ttHeight + 20) {
      // Put above
      tutTooltip.style.top = (rect.top - padding - ttHeight - 15) + 'px';
    } else {
      // If not enough space (e.g. huge target on mobile), center it fixed on screen
      tutTooltip.style.top = '50%';
      tutTooltip.style.left = '50%';
      tutTooltip.style.marginTop = '-110px'; 
      tutTooltip.style.marginLeft = -(tooltipWidth / 2) + 'px';
    }

    if (window.lucide) lucide.createIcons();
  }, 400); // Wait for scroll
}

/* ══════════════════════════════════════
   INIT
   ══════════════════════════════════════ */
function init() {
  // Prevent scrolling while loader is active
  document.body.style.overflow = 'hidden';

  setTheme(getTheme());
  initState();
  pageLoadAnimation();
  render();
  bindEvents();
  initParticles();

  // Handle initial splash loader (3 seconds)
  setTimeout(() => {
    const loader = document.getElementById('initial-loader');
    if (loader) {
      loader.classList.add('fade-out');
      document.body.style.overflow = '';
      setTimeout(() => loader.remove(), 600);
    }
  }, 3000);

  // Show welcome if first time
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
