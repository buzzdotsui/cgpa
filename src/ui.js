import { SEMESTER_NAMES, FAQS, CLASSIFICATIONS, getClassification, gpaClass, gpaColorHex, escHtml } from './data.js';

/* ── Navbar ── */
export function renderNavbar(isDark) {
  return `
  <nav class="navbar no-print">
    <div class="container" style="display:flex;align-items:center;justify-content:space-between;height:64px">
      <a href="#" style="display:flex;align-items:center;gap:12px;text-decoration:none">
        <div style="width:40px;height:40px;border-radius:var(--radius-md);background:var(--accent-gradient);display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px var(--accent-glow)">
          <i data-lucide="graduation-cap" style="width:22px;height:22px;color:#fff"></i>
        </div>
        <span class="font-display gradient-text" style="font-size:1.25rem;font-weight:800;letter-spacing:-0.02em">FUTA CGPA</span>
      </a>
      <div class="hide-mobile" style="display:flex;align-items:center;gap:6px">
        <a href="#calculator" class="nav-link">Calculator</a>
        <a href="#analytics" class="nav-link">Analytics</a>
        <a href="#projector" class="nav-link">Projector</a>
        <a href="#faq" class="nav-link">FAQ</a>
      </div>
      <div style="display:flex;align-items:center;gap:10px">
        <button id="start-tutorial-btn" class="btn-ghost hide-mobile" title="View Tutorial" style="padding:8px;border-radius:50%">
          <i data-lucide="help-circle" style="width:18px;height:18px;color:var(--accent)"></i>
        </button>
        <button id="theme-toggle" class="btn-ghost" style="padding:8px;border-radius:50%" title="Toggle theme">
          <i data-lucide="${isDark ? 'sun' : 'moon'}" style="width:18px;height:18px"></i>
        </button>
        <button id="export-btn" class="btn-primary hide-mobile" title="Export PDF" style="padding:8px 16px;border-radius:var(--radius-xl)">
          <i data-lucide="download" style="width:14px;height:14px"></i> Export
        </button>
        <button id="hamburger-btn" class="hamburger hide-desktop" aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </nav>
  <style>
    .nav-link { padding:8px 16px; border-radius:var(--radius-md); color:var(--text-secondary); font-size:0.875rem; font-weight:500; transition:all 0.2s; }
    .nav-link:hover { background:var(--bg-card-hover); color:var(--text-primary); }
  </style>
  <div id="nav-overlay" class="nav-overlay"></div>
  <div id="mobile-nav" class="mobile-nav">
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:24px;padding:0 16px">
        <div style="width:36px;height:36px;border-radius:var(--radius-sm);background:var(--accent-gradient);display:flex;align-items:center;justify-content:center">
          <i data-lucide="graduation-cap" style="width:20px;height:20px;color:#fff"></i>
        </div>
        <span class="font-display gradient-text" style="font-size:1.1rem;font-weight:800">Menu</span>
    </div>
    <a href="#calculator" class="mobile-link"><i data-lucide="calculator" style="width:18px;height:18px;color:var(--accent)"></i> Calculator</a>
    <a href="#analytics" class="mobile-link"><i data-lucide="bar-chart-3" style="width:18px;height:18px;color:var(--info)"></i> Analytics</a>
    <a href="#projector" class="mobile-link"><i data-lucide="target" style="width:18px;height:18px;color:var(--warning)"></i> Projector</a>
    <a href="#faq" class="mobile-link"><i data-lucide="help-circle" style="width:18px;height:18px;color:var(--success)"></i> FAQ</a>
    <a href="#" id="mobile-export" class="mobile-link"><i data-lucide="download" style="width:18px;height:18px"></i> Export PDF</a>
    <a href="#" id="mobile-tutorial" class="mobile-link"><i data-lucide="play-circle" style="width:18px;height:18px;color:var(--accent)"></i> View Tutorial</a>
    <div style="margin-top:auto;padding-top:24px;border-top:1px solid var(--border-subtle);text-align:center">
      <p style="font-size:.75rem;color:var(--text-muted);margin-bottom:12px">Connect with the Developer</p>
      <div style="display:flex;justify-content:center;gap:12px">
        <a href="https://github.com/buzzdotsui" target="_blank" style="color:var(--text-secondary)"><i data-lucide="github" style="width:20px;height:20px"></i></a>
        <a href="https://linkedin.com/testimony-owolabi" target="_blank" style="color:var(--text-secondary)"><i data-lucide="linkedin" style="width:20px;height:20px"></i></a>
        <a href="https://testimonyowolabi.pages.dev" target="_blank" style="color:var(--text-secondary)"><i data-lucide="globe" style="width:20px;height:20px"></i></a>
        <a href="https://x.com/testytech_PR" target="_blank" style="color:var(--text-secondary)"><i data-lucide="twitter" style="width:20px;height:20px"></i></a>
        <a href="https://wa.me/2348133583097" target="_blank" style="color:var(--text-secondary)"><i data-lucide="phone" style="width:20px;height:20px"></i></a>
      </div>
    </div>
  </div>`;
}

/* ── Dashboard Stats ── */
export function renderDashboard(semesters, cgpa, totalCredits, totalCourses, activeSem) {
  const cls = getClassification(cgpa);
  const clsLabel = cls ? cls.short : '—';
  const clsClass = cls ? cls.cls : '';
  const activeGPA = semesters[activeSem]?.gpa || 0;
  const gaugeColor = gpaColorHex(activeGPA);
  const circ = 2 * Math.PI * 54;
  const offset = circ - (activeGPA / 5) * circ;

  return `
  <section id="dashboard" style="padding:40px 0 0">
    <div class="container">
      <div class="dash-grid" id="tut-dashboard">
        <div class="glass card-3d" style="border-radius:var(--radius-xl);padding:24px">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px">
            <div style="width:36px;height:36px;border-radius:var(--radius-md);background:var(--accent-bg);display:flex;align-items:center;justify-content:center">
              <i data-lucide="trophy" style="width:18px;height:18px;color:var(--accent)"></i>
            </div>
            <span style="font-size:.8rem;color:var(--text-muted);font-weight:500">Cumulative GPA</span>
          </div>
          <div class="stat-num gradient-text" style="font-size:2.8rem" id="cgpa-display">${cgpa.toFixed(2)}</div>
          <div class="badge ${clsClass}" style="margin-top:10px;background:${cls ? cls.color : 'var(--text-muted)'}15;border:1px solid ${cls ? cls.color : 'var(--text-muted)'}30;padding:4px 12px;font-size:0.75rem">${clsLabel}</div>
        </div>
        <div class="glass card-3d" style="border-radius:var(--radius-xl);padding:24px">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px">
            <div style="width:36px;height:36px;border-radius:var(--radius-md);background:var(--info-bg);display:flex;align-items:center;justify-content:center">
              <i data-lucide="book-open" style="width:18px;height:18px;color:var(--info)"></i>
            </div>
            <span style="font-size:.8rem;color:var(--text-muted);font-weight:500">Total Credits</span>
          </div>
          <div class="stat-num" style="font-size:2.8rem;color:var(--text-primary)" id="credits-display">${totalCredits}</div>
          <p style="font-size:.8rem;color:var(--text-muted);margin-top:12px">${semesters.filter(s => s.saved).length} semesters saved</p>
        </div>
        <div class="glass card-3d" style="border-radius:var(--radius-xl);padding:24px">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px">
            <div style="width:36px;height:36px;border-radius:var(--radius-md);background:var(--success-bg);display:flex;align-items:center;justify-content:center">
              <i data-lucide="layers" style="width:18px;height:18px;color:var(--success)"></i>
            </div>
            <span style="font-size:.8rem;color:var(--text-muted);font-weight:500">Total Courses</span>
          </div>
          <div class="stat-num" style="font-size:2.8rem;color:var(--text-primary)" id="courses-display">${totalCourses}</div>
          <p style="font-size:.8rem;color:var(--text-muted);margin-top:12px">across all semesters</p>
        </div>
        <div class="glass card-3d" style="border-radius:var(--radius-xl);padding:24px;display:flex;flex-direction:column;align-items:center;justify-content:center">
          <span style="font-size:.8rem;color:var(--text-muted);font-weight:500;margin-bottom:12px">Current Semester</span>
          <div style="position:relative;width:110px;height:110px;display:flex;align-items:center;justify-content:center">
            <svg viewBox="0 0 120 120" width="110" height="110" style="position:absolute;inset:0">
              <circle cx="60" cy="60" r="54" class="gauge-track"/>
              <circle cx="60" cy="60" r="54" class="gauge-fill" id="gauge-fill"
                stroke="${gaugeColor}" stroke-dasharray="${circ}" stroke-dashoffset="${offset}"/>
            </svg>
            <div class="stat-num gpa-num ${gpaClass(activeGPA)}" style="font-size:1.6rem;z-index:2" id="sem-gpa-display">${activeGPA.toFixed(2)}</div>
          </div>
          <span style="font-size:.75rem;color:var(--text-muted);margin-top:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.05em">${SEMESTER_NAMES[activeSem]}</span>
        </div>
      </div>
    </div>
  </section>`;
}

/* ── Semester Tabs ── */
export function renderTabs(semesters, activeSem) {
  let tabs = '';
  for (let i = 0; i < semesters.length; i++) {
    const s = semesters[i];
    const active = i === activeSem ? 'active' : '';
    const dot = s.saved ? `<span style="width:6px;height:6px;border-radius:50%;background:var(--success);display:inline-block;margin-left:6px;box-shadow:0 0 6px var(--success)"></span>` : '';
    tabs += `<button class="sem-tab ${active}" data-sem="${i}">${SEMESTER_NAMES[i]}${dot}</button>`;
  }
  return `
  <div style="padding:32px 0 0">
    <div class="container">
      <div class="tabs-scroll" style="display:flex;gap:8px;padding-bottom:8px" id="sem-tabs">${tabs}</div>
    </div>
  </div>`;
}

/* ── Course Table ── */
export function renderCourseTable(semester, semIndex) {
  let rows = '';
  semester.courses.forEach((c, i) => {
    const gradeOpts = ['A', 'B', 'C', 'D', 'E', 'F'].map(g =>
      `<option value="${g}" ${c.grade === g ? 'selected' : ''}>${g}</option>`
    ).join('');
    rows += `
    <div class="course-row fade-in" style="display:grid;grid-template-columns:1fr 80px 80px 90px 44px;gap:12px;align-items:center;padding:12px 16px" data-idx="${i}">
      <input class="course-input" type="text" placeholder="Course Code (e.g. CSC 101)" value="${escHtml(c.name)}" data-field="name" data-ci="${i}"/>
      <input class="course-input" type="number" min="1" max="12" placeholder="Units" value="${c.units || ''}" data-field="units" data-ci="${i}" style="text-align:center;font-weight:600"/>
      <input class="course-input" type="number" min="0" max="100" placeholder="Score" value="${c.score === null ? '' : c.score}" data-field="score" data-ci="${i}" style="text-align:center;font-weight:600"/>
      <select class="course-input" data-field="grade" data-ci="${i}" style="font-weight:700;color:var(--accent)">${gradeOpts}</select>
      <button class="btn-danger" data-del="${i}" title="Remove Course" style="padding:8px;justify-content:center;border-radius:var(--radius-md)"><i data-lucide="trash-2" style="width:16px;height:16px"></i></button>
    </div>`;
  });

  // Mobile course cards
  let mobileRows = '';
  semester.courses.forEach((c, i) => {
    const gradeOpts = ['A', 'B', 'C', 'D', 'E', 'F'].map(g =>
      `<option value="${g}" ${c.grade === g ? 'selected' : ''}>${g}</option>`
    ).join('');
    mobileRows += `
    <div class="glass-md fade-in" style="border-radius:var(--radius-md);padding:16px;margin-bottom:12px;border-left:3px solid var(--accent)" data-idx="${i}">
      <div style="display:flex;justify-content:space-between;margin-bottom:12px;align-items:center">
        <input class="course-input" type="text" placeholder="Course Code" value="${escHtml(c.name)}" data-field="name" data-ci="${i}" style="flex:1;margin-right:12px;font-weight:600;font-size:1rem"/>
        <button class="btn-danger" data-del="${i}" title="Remove" style="padding:8px;border-radius:var(--radius-sm)"><i data-lucide="trash-2" style="width:16px;height:16px"></i></button>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px">
        <div><label style="font-size:.7rem;color:var(--text-muted);font-weight:600;text-transform:uppercase;margin-bottom:6px;display:block">Units</label><input class="course-input" type="number" min="1" max="12" value="${c.units || ''}" data-field="units" data-ci="${i}" style="text-align:center;font-weight:600"/></div>
        <div><label style="font-size:.7rem;color:var(--text-muted);font-weight:600;text-transform:uppercase;margin-bottom:6px;display:block">Score</label><input class="course-input" type="number" min="0" max="100" value="${c.score === null ? '' : c.score}" data-field="score" data-ci="${i}" style="text-align:center;font-weight:600"/></div>
        <div><label style="font-size:.7rem;color:var(--text-muted);font-weight:600;text-transform:uppercase;margin-bottom:6px;display:block">Grade</label><select class="course-input" data-field="grade" data-ci="${i}" style="font-weight:700;color:var(--accent)">${gradeOpts}</select></div>
      </div>
    </div>`;
  });

  return `
  <div class="hide-mobile">
    <div style="display:grid;grid-template-columns:1fr 80px 80px 90px 44px;gap:12px;padding:12px 16px;font-size:.75rem;color:var(--text-muted);font-weight:700;text-transform:uppercase;letter-spacing:.05em;border-bottom:1px solid var(--border-subtle);margin-bottom:8px">
      <span>Course Code / Name</span><span style="text-align:center">Units</span><span style="text-align:center">Score</span><span>Grade</span><span></span>
    </div>
    <div id="course-list">${rows}</div>
  </div>
  <div class="hide-desktop" id="course-list-mobile">${mobileRows}</div>`;
}

/* ── Analytics Section ── */
export function renderAnalytics() {
  return `
  <section id="analytics" class="reveal" style="padding:60px 0 20px">
    <div class="container" id="tut-analytics">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:24px">
        <div style="width:40px;height:40px;border-radius:var(--radius-md);background:var(--accent-bg);display:flex;align-items:center;justify-content:center">
          <i data-lucide="bar-chart-3" style="width:20px;height:20px;color:var(--accent)"></i>
        </div>
        <div>
          <h2 class="section-title">Semester Trend</h2>
          <p style="font-size:0.85rem;color:var(--text-muted);margin-top:2px">Visualize your academic progress over time</p>
        </div>
      </div>
      <div class="glass-md" style="border-radius:var(--radius-2xl);padding:32px 24px;box-shadow:var(--shadow-card)">
        <canvas id="gpa-chart" height="320"></canvas>
      </div>
    </div>
  </section>`;
}

/* ── GPA Projector ── */
export function renderProjector(semesters) {
  // Find unsaved semesters
  const unsavedSemesters = semesters.filter(s => !s.saved);
  let unitsInputsHTML = '';

  if (unsavedSemesters.length === 0) {
    unitsInputsHTML = `<p style="color:var(--success);font-weight:600;font-size:0.9rem;text-align:center">All 10 semesters saved! You have completed your program.</p>`;
  } else {
    unsavedSemesters.forEach(s => {
      const idx = semesters.indexOf(s);
      const name = SEMESTER_NAMES[idx];
      unitsInputsHTML += `
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;border-bottom:1px solid var(--border-subtle);padding-bottom:12px">
          <label style="font-size:.85rem;color:var(--text-secondary);font-weight:600">${name}</label>
          <div style="display:flex;align-items:center;gap:8px">
            <input class="course-input goal-sem-units" type="number" data-idx="${idx}" min="1" max="30" value="20" style="width:70px;text-align:center;padding:8px"/>
            <span style="font-size:0.75rem;color:var(--text-muted);font-weight:600;text-transform:uppercase">Units</span>
          </div>
        </div>
      `;
    });
  }

  return `
  <section id="projector" class="reveal" style="padding:40px 0 20px">
    <div class="container" id="tut-projector">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:24px">
        <div style="width:40px;height:40px;border-radius:var(--radius-md);background:var(--warning-bg);display:flex;align-items:center;justify-content:center">
          <i data-lucide="target" style="width:20px;height:20px;color:var(--warning)"></i>
        </div>
        <div>
          <h2 class="section-title">Target CGPA Goal Planner</h2>
          <p style="font-size:0.85rem;color:var(--text-muted);margin-top:2px">Find out what grades you need to hit your dream CGPA.</p>
        </div>
      </div>
      
      <div class="glass-md" style="border-radius:var(--radius-2xl);padding:32px;box-shadow:var(--shadow-card);max-width:600px">
        <p style="font-size:.9rem;color:var(--text-secondary);margin-bottom:24px;line-height:1.6">Enter your <strong>Dream CGPA</strong> below. We've automatically detected your remaining semesters and pre-filled them with an average of 20 units. You can adjust the exact units for each semester manually.</p>
        
        <div style="margin-bottom:24px">
          <label style="font-size:.8rem;color:var(--text-muted);font-weight:600;margin-bottom:8px;display:block;text-transform:uppercase;letter-spacing:0.05em">Dream CGPA</label>
          <input class="course-input" type="number" id="goal-cgpa" min="0" max="5" step="0.01" placeholder="e.g. 4.50" style="font-size:1.2rem;font-weight:700;width:100%;max-width:200px"/>
        </div>
        
        <div style="margin-bottom:24px;background:var(--bg-card);border:1px solid var(--border-subtle);border-radius:var(--radius-lg);padding:20px">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
            <h4 style="font-size:0.85rem;font-weight:700;color:var(--text-primary);text-transform:uppercase;letter-spacing:0.05em">Remaining Semesters</h4>
            <span class="badge" style="background:var(--accent-bg);color:var(--accent);border:1px solid var(--accent-border)">${unsavedSemesters.length} Left</span>
          </div>
          <div id="goal-units-container">
            ${unitsInputsHTML}
          </div>
        </div>

        <button class="btn-primary" id="goal-calc-btn" style="width:100%;justify-content:center;padding:14px;border-radius:var(--radius-lg);background:var(--success);color:#fff" ${unsavedSemesters.length === 0 ? 'disabled' : ''}>
          <i data-lucide="target" style="width:18px;height:18px"></i> Calculate Required GPA
        </button>
        <div id="goal-result" class="proj-result" style="margin-top:24px"></div>
      </div>
    </div>
  </section>`;
}

/* ── FAQ ── */
export function renderFAQ() {
  let items = '';
  FAQS.forEach((f, i) => {
    items += `
    <div class="glass-md hover-lift" style="border-radius:var(--radius-lg);margin-bottom:12px;transition:transform 0.2s">
      <button class="faq-toggle" data-faq="${i}" style="width:100%;padding:20px 24px;display:flex;align-items:center;justify-content:space-between;background:none;border:none;cursor:pointer;color:var(--text-primary);font-size:1rem;font-weight:600;font-family:var(--font-body);text-align:left">
        <span>${escHtml(f.q)}</span>
        <div style="width:32px;height:32px;border-radius:50%;background:var(--bg-input);display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-left:16px">
          <i data-lucide="chevron-down" style="width:18px;height:18px;color:var(--text-secondary);transition:transform .3s" id="faq-icon-${i}"></i>
        </div>
      </button>
      <div class="faq-body" id="faq-body-${i}">
        <div style="padding:0 24px 24px;font-size:.9rem;color:var(--text-secondary);line-height:1.7">${escHtml(f.a)}</div>
      </div>
    </div>`;
  });
  return `
  <section id="faq" class="reveal" style="padding:40px 0 60px">
    <div class="container">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:24px">
        <div style="width:40px;height:40px;border-radius:var(--radius-md);background:var(--success-bg);display:flex;align-items:center;justify-content:center">
          <i data-lucide="help-circle" style="width:20px;height:20px;color:var(--success)"></i>
        </div>
        <div>
          <h2 class="section-title">Frequently Asked Questions</h2>
          <p style="font-size:0.85rem;color:var(--text-muted);margin-top:2px">Everything you need to know about the grading system</p>
        </div>
      </div>
      <div style="max-width:800px">
        ${items}
      </div>
    </div>
  </section>`;
}

/* ── Footer ── */
export function renderFooter() {
  return `
  <footer class="no-print" style="position:relative;background:var(--bg-secondary);margin-top:60px;overflow:hidden">
    <!-- Premium Gradient Top Border -->
    <div style="position:absolute;top:0;left:0;right:0;height:4px;background:var(--accent-gradient);opacity:0.8"></div>
    <!-- Subtle glow behind footer content -->
    <div style="position:absolute;bottom:-100px;left:50%;transform:translateX(-50%);width:600px;height:200px;background:var(--accent-glow);filter:blur(80px);border-radius:50%;pointer-events:none;z-index:0"></div>
    
    <div class="container" style="position:relative;z-index:1;padding:32px 0 16px">
      <div class="footer-layout">
        <!-- Brand & Description -->
        <div style="display:flex;flex-direction:column;align-items:flex-start;gap:12px;flex:1;min-width:280px">
          <a href="#" style="display:flex;align-items:center;gap:12px;text-decoration:none">
            <div style="width:36px;height:36px;border-radius:var(--radius-md);background:var(--accent-gradient);display:flex;align-items:center;justify-content:center;box-shadow:0 8px 24px var(--accent-glow)">
              <i data-lucide="graduation-cap" style="width:20px;height:20px;color:#fff"></i>
            </div>
            <span class="font-display gradient-text" style="font-size:1.3rem;font-weight:800;letter-spacing:-0.02em">FUTA CGPA</span>
          </a>
          <p style="font-size:.9rem;color:var(--text-secondary);max-width:400px;line-height:1.6;margin:0">
            The most advanced, perfectly accurate, and privacy-first Cumulative Grade Point Average calculator specifically built for Nigerian University students.
          </p>
          <div style="margin-top:8px;font-size:0.8rem;color:var(--text-faint)">
            <p>&copy; ${new Date().getFullYear()} TESTYTECH. All rights reserved.</p>
          </div>
        </div>

        <!-- Social Connect -->
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:12px;flex:1;min-width:280px">
          <p style="font-size:.8rem;font-weight:700;color:var(--text-primary);text-transform:uppercase;letter-spacing:0.1em;margin-bottom:4px;text-align:right">Connect with the Developer</p>
          <div style="display:flex;gap:16px;justify-content:flex-end;flex-wrap:wrap">
            <a href="https://github.com/buzzdotsui" target="_blank" rel="noopener noreferrer" style="display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;background:var(--bg-card);border:1px solid var(--border-medium);color:var(--text-muted);transition:all 0.3s cubic-bezier(.4,0,.2,1)" onmouseover="this.style.color='var(--text-primary)';this.style.borderColor='var(--border-focus)';this.style.transform='translateY(-4px)';this.style.boxShadow='0 8px 20px rgba(0,0,0,0.15)'" onmouseout="this.style.color='var(--text-muted)';this.style.borderColor='var(--border-medium)';this.style.transform='translateY(0)';this.style.boxShadow='none'" title="GitHub">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
            </a>
            <a href="https://linkedin.com/in/testimony-owolabi" target="_blank" rel="noopener noreferrer" style="display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;background:var(--bg-card);border:1px solid var(--border-medium);color:var(--text-muted);transition:all 0.3s cubic-bezier(.4,0,.2,1)" onmouseover="this.style.color='#0a66c2';this.style.borderColor='#0a66c2';this.style.transform='translateY(-4px)';this.style.boxShadow='0 8px 20px rgba(10,102,194,0.2)'" onmouseout="this.style.color='var(--text-muted)';this.style.borderColor='var(--border-medium)';this.style.transform='translateY(0)';this.style.boxShadow='none'" title="LinkedIn">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
            <a href="https://testimonyowolabi.pages.dev" target="_blank" rel="noopener noreferrer" style="display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;background:var(--bg-card);border:1px solid var(--border-medium);color:var(--text-muted);transition:all 0.3s cubic-bezier(.4,0,.2,1)" onmouseover="this.style.color='var(--accent)';this.style.borderColor='var(--accent)';this.style.transform='translateY(-4px)';this.style.boxShadow='0 8px 20px var(--accent-glow)'" onmouseout="this.style.color='var(--text-muted)';this.style.borderColor='var(--border-medium)';this.style.transform='translateY(0)';this.style.boxShadow='none'" title="Portfolio Website">
              <i data-lucide="globe" style="width:20px;height:20px"></i>
            </a>
            <a href="https://x.com/testytech_PR" target="_blank" rel="noopener noreferrer" style="display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;background:var(--bg-card);border:1px solid var(--border-medium);color:var(--text-muted);transition:all 0.3s cubic-bezier(.4,0,.2,1)" onmouseover="this.style.color='#1DA1F2';this.style.borderColor='#1DA1F2';this.style.transform='translateY(-4px)';this.style.boxShadow='0 8px 20px rgba(29,161,242,0.2)'" onmouseout="this.style.color='var(--text-muted)';this.style.borderColor='var(--border-medium)';this.style.transform='translateY(0)';this.style.boxShadow='none'" title="X (Twitter)">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="https://wa.me/2348133583097" target="_blank" rel="noopener noreferrer" style="display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;background:var(--bg-card);border:1px solid var(--border-medium);color:var(--text-muted);transition:all 0.3s cubic-bezier(.4,0,.2,1)" onmouseover="this.style.color='#25D366';this.style.borderColor='#25D366';this.style.transform='translateY(-4px)';this.style.boxShadow='0 8px 20px rgba(37,211,102,0.2)'" onmouseout="this.style.color='var(--text-muted)';this.style.borderColor='var(--border-medium)';this.style.transform='translateY(0)';this.style.boxShadow='none'" title="WhatsApp / Call">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  </footer>`;
}

/* ── Sticky Bottom Bar ── */
export function renderStickyBar() {
  return `
  <div class="sticky-bar no-print" style="padding:16px 0;box-shadow:0 -10px 40px rgba(0,0,0,0.1)">
    <div class="container" style="display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;max-width:800px;margin:0 auto">
      <button class="btn-ghost" id="add-course-btn" style="flex:1;min-width:140px;justify-content:center;padding:12px;border-radius:var(--radius-md);border-color:var(--border-strong)">
        <i data-lucide="plus" style="width:16px;height:16px"></i> Add Course
      </button>
      <button class="btn-primary" id="save-sem-btn" style="flex:1;min-width:140px;justify-content:center;padding:12px;border-radius:var(--radius-md);font-size:0.9rem">
        <i data-lucide="save" style="width:16px;height:16px"></i> Save Semester
      </button>
      <button class="btn-danger" id="clear-sem-btn" title="Clear semester" style="flex-shrink:0;padding:12px;border-radius:var(--radius-md)">
        <i data-lucide="trash-2" style="width:18px;height:18px"></i>
      </button>
    </div>
  </div>`;
}

/* ── Tutorial Elements ── */
export function renderTutorial() {
  return `
  <div id="tutorial-overlay" class="tutorial-overlay"></div>
  <div id="tutorial-spotlight" class="tutorial-spotlight"></div>
  <div id="tutorial-welcome" class="tutorial-welcome">
    <div class="tutorial-welcome-card">
      <div class="tw-icon"><i data-lucide="sparkles" style="width:32px;height:32px;color:#fff"></i></div>
      <h2 class="font-display gradient-text" style="font-size:2rem;font-weight:800;margin-bottom:12px;line-height:1.1">Welcome to FUTA CGPA</h2>
      <p style="color:var(--text-secondary);font-size:0.95rem;line-height:1.6;margin-bottom:32px">
        The most advanced, completely accurate, and private grading tool for Nigerian University students. Let's take a quick 1-minute tour to see how it works!
      </p>
      <div style="display:flex;gap:12px">
        <button id="tw-skip-btn" class="btn-ghost" style="flex:1;justify-content:center;padding:12px;border-radius:var(--radius-lg)">Skip Tour</button>
        <button id="tw-start-btn" class="btn-primary" style="flex:1;justify-content:center;padding:12px;border-radius:var(--radius-lg)">Start Tour</button>
      </div>
    </div>
  </div>
  <div id="tutorial-tooltip" class="tutorial-tooltip"></div>
  `;
}
