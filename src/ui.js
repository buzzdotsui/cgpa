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
          <p style="font-size:.8rem;color:var(--text-muted);margin-top:12px">${semesters.filter(s=>s.saved).length} semesters saved</p>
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
    const gradeOpts = ['A','B','C','D','E','F'].map(g =>
      `<option value="${g}" ${c.grade===g?'selected':''}>${g}</option>`
    ).join('');
    rows += `
    <div class="course-row fade-in" style="display:grid;grid-template-columns:1fr 80px 80px 90px 44px;gap:12px;align-items:center;padding:12px 16px" data-idx="${i}">
      <input class="course-input" type="text" placeholder="Course Code (e.g. CSC 101)" value="${escHtml(c.name)}" data-field="name" data-ci="${i}"/>
      <input class="course-input" type="number" min="1" max="12" placeholder="Units" value="${c.units||''}" data-field="units" data-ci="${i}" style="text-align:center;font-weight:600"/>
      <input class="course-input" type="number" min="0" max="100" placeholder="Score" value="${c.score===null?'':c.score}" data-field="score" data-ci="${i}" style="text-align:center;font-weight:600"/>
      <select class="course-input" data-field="grade" data-ci="${i}" style="font-weight:700;color:var(--accent)">${gradeOpts}</select>
      <button class="btn-danger" data-del="${i}" title="Remove Course" style="padding:8px;justify-content:center;border-radius:var(--radius-md)"><i data-lucide="trash-2" style="width:16px;height:16px"></i></button>
    </div>`;
  });

  // Mobile course cards
  let mobileRows = '';
  semester.courses.forEach((c, i) => {
    const gradeOpts = ['A','B','C','D','E','F'].map(g =>
      `<option value="${g}" ${c.grade===g?'selected':''}>${g}</option>`
    ).join('');
    mobileRows += `
    <div class="glass-md fade-in" style="border-radius:var(--radius-md);padding:16px;margin-bottom:12px;border-left:3px solid var(--accent)" data-idx="${i}">
      <div style="display:flex;justify-content:space-between;margin-bottom:12px;align-items:center">
        <input class="course-input" type="text" placeholder="Course Code" value="${escHtml(c.name)}" data-field="name" data-ci="${i}" style="flex:1;margin-right:12px;font-weight:600;font-size:1rem"/>
        <button class="btn-danger" data-del="${i}" title="Remove" style="padding:8px;border-radius:var(--radius-sm)"><i data-lucide="trash-2" style="width:16px;height:16px"></i></button>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px">
        <div><label style="font-size:.7rem;color:var(--text-muted);font-weight:600;text-transform:uppercase;margin-bottom:6px;display:block">Units</label><input class="course-input" type="number" min="1" max="12" value="${c.units||''}" data-field="units" data-ci="${i}" style="text-align:center;font-weight:600"/></div>
        <div><label style="font-size:.7rem;color:var(--text-muted);font-weight:600;text-transform:uppercase;margin-bottom:6px;display:block">Score</label><input class="course-input" type="number" min="0" max="100" value="${c.score===null?'':c.score}" data-field="score" data-ci="${i}" style="text-align:center;font-weight:600"/></div>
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
export function renderProjector() {
  return `
  <section id="projector" class="reveal" style="padding:40px 0 20px">
    <div class="container" id="tut-projector">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:24px">
        <div style="width:40px;height:40px;border-radius:var(--radius-md);background:var(--warning-bg);display:flex;align-items:center;justify-content:center">
          <i data-lucide="target" style="width:20px;height:20px;color:var(--warning)"></i>
        </div>
        <div>
          <h2 class="section-title">CGPA Projector</h2>
          <p style="font-size:0.85rem;color:var(--text-muted);margin-top:2px">Model your future CGPA with target scores</p>
        </div>
      </div>
      <div class="glass-md" style="border-radius:var(--radius-2xl);padding:32px;box-shadow:var(--shadow-card)">
        <p style="font-size:.9rem;color:var(--text-secondary);margin-bottom:24px;line-height:1.6">Enter your expected GPA and the total credit units for your next semester to see how it will affect your overall Cumulative GPA.</p>
        <div style="display:grid;grid-template-columns:1fr 1fr auto;gap:16px;align-items:end">
          <div>
            <label style="font-size:.8rem;color:var(--text-muted);font-weight:600;margin-bottom:8px;display:block;text-transform:uppercase;letter-spacing:0.05em">Target GPA</label>
            <input class="course-input" type="number" id="proj-gpa" min="0" max="5" step="0.01" placeholder="e.g. 4.50" style="font-size:1.1rem;font-weight:600"/>
          </div>
          <div>
            <label style="font-size:.8rem;color:var(--text-muted);font-weight:600;margin-bottom:8px;display:block;text-transform:uppercase;letter-spacing:0.05em">Planned Credits</label>
            <input class="course-input" type="number" id="proj-credits" min="1" max="30" placeholder="e.g. 18" style="font-size:1.1rem;font-weight:600"/>
          </div>
          <button class="btn-primary" id="proj-calc-btn" style="padding:12px 24px;border-radius:var(--radius-lg)">
            <i data-lucide="calculator" style="width:16px;height:16px"></i> Calculate
          </button>
        </div>
        <div id="proj-result" class="proj-result" style="margin-top:24px"></div>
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
    
    <div class="container" style="position:relative;z-index:1;padding:60px 0 40px">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:40px;text-align:left">
        <!-- Brand & Description -->
        <div style="display:flex;flex-direction:column;align-items:flex-start;gap:16px;flex:1;min-width:300px">
          <a href="#" style="display:flex;align-items:center;gap:12px;text-decoration:none">
            <div style="width:40px;height:40px;border-radius:var(--radius-md);background:var(--accent-gradient);display:flex;align-items:center;justify-content:center;box-shadow:0 8px 24px var(--accent-glow)">
              <i data-lucide="graduation-cap" style="width:22px;height:22px;color:#fff"></i>
            </div>
            <span class="font-display gradient-text" style="font-size:1.4rem;font-weight:800;letter-spacing:-0.02em">FUTA CGPA</span>
          </a>
          <p style="font-size:.95rem;color:var(--text-secondary);max-width:400px;line-height:1.7;margin:0">
            The most advanced, perfectly accurate, and privacy-first Cumulative Grade Point Average calculator specifically built for Nigerian University students.
          </p>
          <div style="margin-top:16px;font-size:0.85rem;color:var(--text-faint)">
            <p>&copy; ${new Date().getFullYear()} TESTYTECH. All rights reserved.</p>
          </div>
        </div>

        <!-- Social Connect -->
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:16px;flex:1;min-width:300px">
          <p style="font-size:.8rem;font-weight:700;color:var(--text-primary);text-transform:uppercase;letter-spacing:0.1em;margin-bottom:8px;text-align:right">Connect with the Developer</p>
          <div style="display:flex;flex-direction:column;gap:16px;align-items:flex-end">
            <a href="https://github.com/buzzdotsui" target="_blank" rel="noopener noreferrer" style="display:flex;align-items:center;gap:12px;color:var(--text-secondary);text-decoration:none;font-weight:500;transition:all 0.2s" onmouseover="this.style.color='var(--text-primary)';this.style.transform='translateX(-4px)'" onmouseout="this.style.color='var(--text-secondary)';this.style.transform='translateX(0)'">
              <span>GitHub</span> <i data-lucide="github" style="width:20px;height:20px"></i>
            </a>
            <a href="https://linkedin.com/testimony-owolabi" target="_blank" rel="noopener noreferrer" style="display:flex;align-items:center;gap:12px;color:var(--text-secondary);text-decoration:none;font-weight:500;transition:all 0.2s" onmouseover="this.style.color='#0a66c2';this.style.transform='translateX(-4px)'" onmouseout="this.style.color='var(--text-secondary)';this.style.transform='translateX(0)'">
              <span>LinkedIn</span> <i data-lucide="linkedin" style="width:20px;height:20px"></i>
            </a>
            <a href="https://testimonyowolabi.pages.dev" target="_blank" rel="noopener noreferrer" style="display:flex;align-items:center;gap:12px;color:var(--text-secondary);text-decoration:none;font-weight:500;transition:all 0.2s" onmouseover="this.style.color='var(--accent)';this.style.transform='translateX(-4px)'" onmouseout="this.style.color='var(--text-secondary)';this.style.transform='translateX(0)'">
              <span>Portfolio Website</span> <i data-lucide="globe" style="width:20px;height:20px"></i>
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
