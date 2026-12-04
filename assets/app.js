(() => {
'use strict';

const ROLES = ['AI Engineer', 'Cybersecurity Analyst', 'Data Analyst', 'Cloud and DevOps'];

const ROADMAPS = {
  'AI Engineer': {
    summary: 'Build, evaluate and deploy machine learning and LLM-powered systems.',
    skills: ['Python & PyTorch', 'Transformers & RAG', 'Vector Databases', 'MLOps & Docker'],
    project: 'Build a domain-specific RAG assistant with evaluation metrics.'
  },
  'Cybersecurity Analyst': {
    summary: 'Monitor, detect, investigate and respond to security threats across networks.',
    skills: ['Networking & Linux', 'SIEM & Log Analysis', 'OWASP Top 10', 'Incident Response'],
    project: 'Set up a home SOC lab with Wazuh/Splunk and document attack alerts.'
  },
  'Data Analyst': {
    summary: 'Turn raw business data into clean dashboards, reports and actionable insights.',
    skills: ['SQL & Excel', 'Python (Pandas)', 'Power BI / Tableau', 'Statistics & A/B Testing'],
    project: 'Analyze an e-commerce dataset and build an executive KPI dashboard.'
  },
  'Cloud and DevOps': {
    summary: 'Automate infrastructure, CI/CD pipelines and resilient cloud deployments.',
    skills: ['Linux & Bash', 'Docker & Kubernetes', 'AWS / Azure / GCP', 'Terraform & GitHub Actions'],
    project: 'Deploy a containerized full-stack app with automated CI/CD and monitoring.'
  }
};

const HERO_PREVIEWS = {
  courses: {
    title: 'Learning tracker',
    items: [
      { l: 'Full-Stack Web Security', r: '14 / 20 hrs', p: 70 },
      { l: 'Docker & CI/CD Fundamentals', r: '10 / 10 hrs', p: 100 },
      { l: 'SQL Performance Tuning', r: '4 / 12 hrs', p: 33 }
    ]
  },
  skills: {
    title: 'Skills matrix',
    items: [
      { l: 'JavaScript & TypeScript', b: 'Advanced' },
      { l: 'PHP & MySQL (PDO)', b: 'Intermediate' },
      { l: 'Docker & Linux', b: 'Beginner' }
    ]
  },
  projects: {
    title: 'Portfolio projects',
    items: [
      { l: 'SkillNest Career App', b: 'Live' },
      { l: 'Automated Log Monitor', b: 'Building' },
      { l: 'Resume ATS Analyzer', b: 'Idea' }
    ]
  },
  applications: {
    title: 'Job applications',
    items: [
      { l: 'Northstar Tech · Junior Engineer', b: 'Interview' },
      { l: 'CloudWave · Backend Intern', b: 'Offer' },
      { l: 'DataPulse · Analyst', b: 'Applied' }
    ]
  },
  goals: {
    title: 'Weekly goals',
    items: [
      { l: 'Deploy portfolio v2 to production', b: 'Completed' },
      { l: 'Complete 3 mock technical interviews', b: 'In progress' },
      { l: 'Apply to 5 target roles this week', b: 'Planned' }
    ]
  }
};

const FAQS = [
  {
    q: 'Is my career data private to my account?',
    a: 'Yes. Every course, skill, project, job application and goal is linked to your account in MySQL and protected by session authentication.'
  },
  {
    q: 'Can I export my tracked data for my resume or backup?',
    a: 'Yes! Inside any dashboard module, click the "Export CSV" button to immediately download your filtered table as a spreadsheet-ready CSV file.'
  },
  {
    q: 'Does SkillNest support both Dark and Light mode?',
    a: 'Yes. You can switch between Dark and Light mode anytime from the top bar, dashboard sidebar, or footer, and your preference is saved automatically.'
  },
  {
    q: 'Are there keyboard shortcuts for faster navigation?',
    a: 'Yes! Press "?" anywhere to view all shortcuts, "/" to search inside a module, "N" to add a new item, or "D" to toggle Dark/Light mode.'
  }
];

// Each module = one dashboard sub page with full CRUD (Create, Read, Update, Delete).
const MODS = {
  courses: {
    label: 'Learning tracker',
    noun: 'course',
    cols: ['title', 'platform', 'hours', 'status'],
    filterKey: 'status',
    filterOpts: ['All', 'Planned', 'In progress', 'Completed'],
    empty: 'No courses yet. Add the first course you are learning.',
    fields: [
      { k: 'title', l: 'Course title', t: 'text', req: 1 },
      { k: 'platform', l: 'Platform (Coursera, YouTube…)', h: 'Platform', t: 'text' },
      { k: 'hours', l: 'Hours completed', h: 'Progress', t: 'number', d: 0 },
      { k: 'goal', l: 'Goal hours', t: 'number', d: 10, req: 1 },
      { k: 'status', l: 'Status', t: 'select', o: ['Planned', 'In progress', 'Completed'] }
    ]
  },
  skills: {
    label: 'Skills',
    noun: 'skill',
    cols: ['name', 'category', 'level'],
    filterKey: 'level',
    filterOpts: ['All', 'Beginner', 'Intermediate', 'Advanced'],
    empty: 'No skills yet. Add a skill you have or want to build.',
    fields: [
      { k: 'name', l: 'Skill name', t: 'text', req: 1 },
      { k: 'category', l: 'Category (Programming, Cloud…)', h: 'Category', t: 'text' },
      { k: 'level', l: 'Level', t: 'select', o: ['Beginner', 'Intermediate', 'Advanced'] }
    ]
  },
  projects: {
    label: 'Projects',
    noun: 'project',
    cols: ['title', 'stack', 'status', 'url'],
    filterKey: 'status',
    filterOpts: ['All', 'Idea', 'Building', 'Live'],
    empty: 'No projects yet. Add a project for your portfolio.',
    fields: [
      { k: 'title', l: 'Project title', t: 'text', req: 1 },
      { k: 'stack', l: 'Tech stack', t: 'text' },
      { k: 'url', l: 'Link (https://…)', h: 'Link', t: 'text' },
      { k: 'status', l: 'Status', t: 'select', o: ['Idea', 'Building', 'Live'] },
      { k: 'description', l: 'Description', t: 'area' }
    ]
  },
  applications: {
    label: 'Job applications',
    noun: 'application',
    cols: ['company', 'position', 'status', 'applied_on'],
    filterKey: 'status',
    filterOpts: ['All', 'Applied', 'Interview', 'Offer', 'Rejected'],
    empty: 'No applications yet. Add the first job you applied for.',
    fields: [
      { k: 'company', l: 'Company', t: 'text', req: 1 },
      { k: 'position', l: 'Position', t: 'text', req: 1 },
      { k: 'status', l: 'Status', t: 'select', o: ['Applied', 'Interview', 'Offer', 'Rejected'] },
      { k: 'applied_on', l: 'Applied on', t: 'date' },
      { k: 'notes', l: 'Notes', t: 'area' }
    ]
  },
  goals: {
    label: 'Goals',
    noun: 'goal',
    cols: ['done', 'title', 'due_date'],
    filterKey: 'done',
    filterOpts: ['All', 'Pending', 'Done'],
    empty: 'No goals yet. Add a goal to keep yourself on track.',
    fields: [
      { k: 'title', l: 'Goal', t: 'text', req: 1 },
      { k: 'due_date', l: 'Due date', h: 'Due', t: 'date' },
      { k: 'done', l: 'Mark as done', h: 'Done', t: 'check' }
    ]
  }
};

const NAV = [
  ['overview', 'Overview'],
  ...Object.keys(MODS).map(k => [k, MODS[k].label]),
  ['profile', 'Profile']
];
const PIPE = ['Applied', 'Interview', 'Offer', 'Rejected'];
const $ = s => document.querySelector(s);
const root = $('#root');
const dlg = $('#dlg');
const btt = $('#btt');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

let user = null;
let mode = 'login';
let rows = [];
let tt;
let currentPage = 'home';
let activeFilter = 'All';
let activeSort = 'newest';
let heroTab = 'courses';

/* ---------- Theme (Dark / Light mode) ---------- */
let theme = (() => {
  try {
    const s = localStorage.getItem('skillnest_theme');
    if (s === 'dark' || s === 'light') return s;
  } catch (e) {}
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
})();

function applyTheme(t) {
  theme = t;
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem('skillnest_theme', t); } catch (e) {}
  document.querySelectorAll('[data-theme-toggle]').forEach(b => {
    b.textContent = t === 'dark' ? '☀️ Light mode' : '🌙 Dark mode';
    b.setAttribute('aria-pressed', t === 'dark' ? 'true' : 'false');
  });
  document.querySelectorAll('[data-theme-icon]').forEach(el => {
    el.textContent = t === 'dark' ? '☀' : '☾';
  });
}

function themeBtn(cls = 'btn ghost sm') {
  return `<button type="button" class="${cls}" data-theme-toggle aria-pressed="${theme === 'dark' ? 'true' : 'false'}">${theme === 'dark' ? '☀️ Light mode' : '🌙 Dark mode'}</button>`;
}

applyTheme(theme);

/* ---------- Helpers ---------- */
async function api(a, d, qs = '') {
  try {
    const r = await fetch('api.php?action=' + a + qs, {
      method: d ? 'POST' : 'GET',
      headers: { 'Content-Type': 'application/json' },
      body: d ? JSON.stringify(d) : undefined,
      credentials: 'same-origin'
    });
    return await r.json();
  } catch (e) {
    return { error: 'Server not reachable. Start Apache and MySQL in XAMPP and open this page from localhost.' };
  }
}

function toast(m) {
  const t = $('#toast');
  t.textContent = m;
  t.classList.add('on');
  clearTimeout(tt);
  tt = setTimeout(() => t.classList.remove('on'), 2400);
}

function nav(h) {
  location.hash = h;
}

async function boot() {
  const d = await api('me');
  user = d.user || null;
  render();
}

function openInfoModal(title, html) {
  dlg.innerHTML = `
    <div>
      <h3>${title}</h3>
      <div>${html}</div>
      <div class="row" style="justify-content:flex-end;margin-top:18px">
        <button type="button" class="btn" id="info-close">Close</button>
      </div>
    </div>`;
  $('#info-close').onclick = () => dlg.close();
  dlg.showModal();
}

function showRoadmapModal(role) {
  const rm = ROADMAPS[role];
  if (!rm) return;
  openInfoModal(
    `${esc(role)} Roadmap`,
    `<p class="mut">${esc(rm.summary)}</p>
     <h4 style="margin:12px 0 8px">Core skills to track</h4>
     <div class="row" style="margin-bottom:14px">${rm.skills.map(s => `<span class="badge">${esc(s)}</span>`).join('')}</div>
     <h4 style="margin:12px 0 6px">Recommended portfolio project</h4>
     <p class="mut" style="margin-bottom:16px">${esc(rm.project)}</p>
     <a class="btn sm" href="${user ? '#overview' : '#login'}" id="rm-cta">${user ? 'Open my dashboard' : 'Start tracking this role'}</a>`
  );
  const cta = $('#rm-cta');
  if (cta) cta.onclick = () => dlg.close();
}

function showShortcutsModal() {
  openInfoModal(
    'Keyboard Shortcuts',
    `<div class="preview-box" style="min-height:auto">
      <div class="preview-item"><span>Toggle Dark / Light mode</span><span class="kbd">D</span></div>
      <div class="preview-item"><span>Open shortcuts guide</span><span class="kbd">?</span></div>
      <div class="preview-item"><span>Focus search bar (in module)</span><span class="kbd">/</span></div>
      <div class="preview-item"><span>Add new item (in module)</span><span class="kbd">N</span></div>
      <div class="preview-item"><span>Close open dialog</span><span class="kbd">Esc</span></div>
    </div>`
  );
}

function showLegalModal(type) {
  if (type === 'privacy') {
    openInfoModal(
      'Privacy Policy',
      '<p class="mut">SkillNest stores your workspace data locally inside your own MySQL database. Passwords are encrypted using PHP <code>password_hash</code>, and session cookies use HttpOnly and SameSite protection.</p><p class="mut">You can permanently delete your account and all related records at any time from the Profile page.</p>'
    );
  } else {
    openInfoModal(
      'Terms of Use',
      '<p class="mut">SkillNest is a personal career workspace designed to help learners and developers organize courses, skills, projects, applications, and career goals.</p><p class="mut">All records you create belong exclusively to you and can be exported to CSV whenever needed.</p>'
    );
  }
}

/* ---------- Professional Site Footer (used across ALL pages) ---------- */
function siteFooter(inDashboard = false) {
  const year = new Date().getFullYear();
  let savedEmail = '';
  try { savedEmail = localStorage.getItem('skillnest_newsletter') || ''; } catch (e) {}
  return `
  <footer class="site-footer${inDashboard ? ' in-dash' : ''}">
    <div class="wrap">
      <div class="footer-grid">
        <div class="footer-brand">
          <a class="logo" href="#home"><i></i>SkillNest</a>
          <p>Your all-in-one tech career workspace. Plan courses, organize portfolio projects, track job applications, and hit every career milestone.</p>
          <div class="status-pill"><i></i>Local Workspace Active</div>
          <div class="social-row">
            <button type="button" class="icon-btn" data-copy-email="hello@skillnest.local" title="Copy contact email" aria-label="Copy contact email">✉</button>
            <button type="button" class="icon-btn" data-open-shortcuts title="Keyboard shortcuts (?)" aria-label="Keyboard shortcuts">⌨</button>
            <button type="button" class="icon-btn" data-theme-icon title="Switch Dark / Light mode" aria-label="Switch theme">${theme === 'dark' ? '☀' : '☾'}</button>
            <button type="button" class="icon-btn" data-scroll-top title="Back to top" aria-label="Back to top">↑</button>
          </div>
        </div>

        <div class="footer-col">
          <h4>Workspace</h4>
          <ul class="footer-links">
            <li><a href="${user ? '#overview' : '#login'}">Dashboard Overview</a></li>
            <li><a href="${user ? '#courses' : '#login'}">Learning Tracker</a></li>
            <li><a href="${user ? '#skills' : '#login'}">Skills Matrix</a></li>
            <li><a href="${user ? '#projects' : '#login'}">Portfolio Projects</a></li>
            <li><a href="${user ? '#applications' : '#login'}">Job Applications</a></li>
            <li><a href="${user ? '#goals' : '#login'}">Career Goals</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Career Tracks</h4>
          <ul class="footer-links">
            ${ROLES.map(r => `<li><button type="button" data-roadmap="${esc(r)}">${esc(r)} →</button></li>`).join('')}
          </ul>
        </div>

        <div class="footer-col">
          <h4>Weekly Career Tips</h4>
          <p class="mut" style="font-size:.9rem;margin:0 0 8px">Get curated project ideas, interview prep checklists, and study templates.</p>
          <form class="nl-form" id="nl-form">
            <input type="email" id="nl-email" placeholder="you@example.com" value="${esc(savedEmail)}" aria-label="Email address" required>
            <button type="submit" class="btn sm">Subscribe</button>
          </form>
          <div class="nl-msg ${savedEmail ? 'ok' : 'mut'}" id="nl-msg">${savedEmail ? '✓ Subscribed with ' + esc(savedEmail) : 'No spam. Unsubscribe anytime.'}</div>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© ${year} SkillNest. Built with HTML, CSS, JavaScript, PHP &amp; MySQL.</span>
        <div class="footer-legal">
          <button type="button" data-legal="privacy">Privacy</button>
          <button type="button" data-legal="terms">Terms</button>
          <button type="button" data-open-shortcuts>Shortcuts (<span class="kbd">?</span>)</button>
          <button type="button" data-scroll-top>Back to top ↑</button>
        </div>
      </div>
    </div>
  </footer>`;
}

/* ---------- Pages ---------- */
function topBar(links) {
  return `<div class="wrap nav"><a class="logo" href="#home"><i></i>SkillNest</a><div class="row">${themeBtn()}${links}</div></div>`;
}

function renderHeroPreview() {
  const data = HERO_PREVIEWS[heroTab] || HERO_PREVIEWS.courses;
  return `
    <div class="row" style="justify-content:space-between;margin-bottom:8px">
      <strong style="font-size:.92rem">${esc(data.title)}</strong>
      <span class="mut" style="font-size:.8rem">Interactive preview</span>
    </div>
    ${data.items.map(it => it.p != null
      ? `<div class="preview-item" style="flex-direction:column;align-items:stretch;gap:6px">
           <div class="row" style="justify-content:space-between"><span>${esc(it.l)}</span><small class="mut">${esc(it.r)}</small></div>
           <div class="bar"><i style="width:${it.p}%"></i></div>
         </div>`
      : `<div class="preview-item"><span>${esc(it.l)}</span><span class="badge b-${it.b.toLowerCase().replace(/\s/g, '')}">${esc(it.b)}</span></div>`
    ).join('')}`;
}

function home() {
  return topBar(
    user
      ? '<a class="btn sm" href="#overview">Open dashboard</a>'
      : '<a class="btn ghost sm" href="#login">Log in</a><a class="btn sm" href="#login">Get started</a>'
  ) + `
  <div class="wrap hero">
    <div>
      <span class="eyebrow">✦ Interactive Career Workspace</span>
      <h1>Run your tech career like a project.</h1>
      <p class="mut" style="font-size:1.1rem">Track courses, skills, portfolio projects, job applications and goals in one place. Filter, export CSVs, log study hours in one click, and see your progress live.</p>
      <div class="row">
        <a class="btn" href="${user ? '#overview' : '#login'}">${user ? 'Go to dashboard →' : 'Start for free →'}</a>
        <button type="button" class="btn ghost" data-roadmap="AI Engineer">Explore roadmaps</button>
      </div>
    </div>

    <div class="card">
      <h3 style="margin-bottom:4px">Live workspace preview</h3>
      <p class="mut" style="font-size:.88rem;margin:0">Click any module below to preview how SkillNest organizes your work.</p>
      <div class="preview-tabs">
        ${Object.keys(HERO_PREVIEWS).map(k => `<button type="button" class="chip ${k === heroTab ? 'act' : ''}" data-hero-tab="${k}">${esc(MODS[k].label)}</button>`).join('')}
      </div>
      <div class="preview-box" id="hero-preview">${renderHeroPreview()}</div>
    </div>
  </div>

  <div class="wrap grid3">
    <div class="card hoverable">
      <h3>Learn with a plan</h3>
      <p class="mut" style="margin:0">Log every course with goal hours, bump progress with a single <strong>+1h</strong> click, and track completion automatically.</p>
    </div>
    <div class="card hoverable">
      <h3>Build a portfolio</h3>
      <p class="mut" style="margin:0">Keep projects, tech stacks, statuses and live deployment links organized and ready to share with recruiters.</p>
    </div>
    <div class="card hoverable">
      <h3>Manage applications</h3>
      <p class="mut" style="margin:0">Follow every job from Applied to Interview to Offer with visual pipeline bars, status filters, and CSV export.</p>
    </div>
  </div>

  <section class="wrap section">
    <div class="section-head">
      <div>
        <h2>Choose your target career track</h2>
        <p class="mut" style="margin:0">Click any role to preview recommended skills and a standout portfolio project.</p>
      </div>
    </div>
    <div class="tracks-grid">
      ${ROLES.map(r => `
        <button type="button" class="card hoverable track-card" data-roadmap="${esc(r)}">
          <span class="tag">Career track</span>
          <h3 style="margin:2px 0 4px">${esc(r)}</h3>
          <p class="mut" style="font-size:.86rem;margin:0">${esc(ROADMAPS[r].summary)}</p>
          <span style="margin-top:auto;padding-top:8px;font-size:.84rem;font-weight:600;color:var(--acc)">View roadmap →</span>
        </button>`).join('')}
    </div>
  </section>

  <section class="wrap section">
    <div class="section-head">
      <div>
        <h2>Frequently asked questions</h2>
        <p class="mut" style="margin:0">Click a question to expand the details.</p>
      </div>
    </div>
    <div class="faq-list">
      ${FAQS.map((f, idx) => `
        <div class="card faq-item ${idx === 0 ? 'open' : ''}">
          <button type="button" class="faq-q" aria-expanded="${idx === 0 ? 'true' : 'false'}">
            <span>${esc(f.q)}</span><span>+</span>
          </button>
          <div class="faq-a">${esc(f.a)}</div>
        </div>`).join('')}
    </div>
  </section>
  ${siteFooter(false)}`;
}

function login() {
  const r = mode === 'register';
  return topBar('<a class="btn ghost sm" href="#home">Back to home</a>') + `
  <div class="wrap">
    <form class="card auth" id="lf">
      <h2>${r ? 'Create account' : 'Log in'}</h2>
      <p class="mut">${r ? 'Join SkillNest to save your career workspace.' : 'Welcome back. Log in to open your dashboard.'}</p>
      ${r ? '<label>Name<input id="ln" autocomplete="name" required></label>' : ''}
      <label>Email<input id="le" type="email" autocomplete="email" required></label>
      <label>Password<input id="lp" type="password" autocomplete="${r ? 'new-password' : 'current-password'}" required></label>
      <div class="err" id="er"></div>
      <button type="submit" class="btn" id="lb" style="width:100%">${r ? 'Create account' : 'Log in'}</button>
      <p class="mut" style="margin:14px 0 0;text-align:center">
        ${r ? 'Already have an account?' : 'New here?'}
        <a href="#login" id="sw">${r ? 'Log in' : 'Create an account'}</a>
      </p>
    </form>
  </div>
  ${siteFooter(false)}`;
}

function shell(page, body) {
  return `
  <div class="app">
    <aside class="side">
      <a class="logo brand" href="#home" style="padding:6px 8px 14px"><i></i>SkillNest</a>
      ${NAV.map(([k, l]) => `<a class="lk ${k === page ? 'act' : ''}" href="#${k}">${esc(l)}</a>`).join('')}
      <div class="sp" style="flex:1"></div>
      ${themeBtn('lk')}
      <button type="button" class="lk" data-open-shortcuts>Shortcuts <span class="kbd">?</span></button>
      <a class="lk" href="#home">Home</a>
      <a class="lk" href="#" id="lo">Log out</a>
    </aside>
    <main class="main">
      <div class="main-body">${body}</div>
      ${siteFooter(true)}
    </main>
  </div>`;
}

/* ---------- Overview ---------- */
function overview() {
  return `
    <div class="row" style="justify-content:space-between;margin-bottom:14px">
      <div>
        <h2 style="margin-bottom:4px">Welcome back, ${esc(user.name)}</h2>
        <p class="mut" style="margin:0">Target role: <strong>${esc(user.role)}</strong> · <button type="button" class="btn ghost xs" data-roadmap="${esc(user.role)}">View roadmap</button></p>
      </div>
    </div>
    <div class="quick-actions">
      ${Object.keys(MODS).map(k => `<button type="button" class="btn ghost sm" data-quick-add="${k}">+ Add ${MODS[k].noun}</button>`).join('')}
    </div>
    <div class="stats" id="ov"></div>
    <div class="ov-grid">
      <div class="card" id="pl"><h3>Application pipeline</h3></div>
      <div class="card" id="goal-card"><h3>Goal completion</h3></div>
    </div>`;
}

async function loadOv() {
  const d = await api('stats');
  if (d.error) { toast(d.error); return; }
  const S = [
    ['Courses', d.courses, 'courses'],
    ['Hours learned', d.hours, 'courses'],
    ['Skills', d.skills, 'skills'],
    ['Projects', d.projects, 'projects'],
    ['Applications', d.applications, 'applications'],
    ['Goals done', d.goals_done + '/' + d.goals, 'goals']
  ];
  $('#ov').innerHTML = S.map(([l, v, href]) =>
    `<a class="card stat" href="#${href}"><b>${v}</b><span>${l}</span></a>`
  ).join('');

  const mx = Math.max(1, ...PIPE.map(p => d.pipeline[p] || 0));
  $('#pl').innerHTML = `<h3>Application pipeline</h3>` + (
    d.applications
      ? PIPE.map(p => `<div class="pl"><span>${p}</span><div class="bar"><i style="width:${(d.pipeline[p] || 0) / mx * 100}%"></i></div><b>${d.pipeline[p] || 0}</b></div>`).join('')
      : '<p class="mut" style="margin:0">No applications yet. Click <strong>+ Add application</strong> above to start tracking.</p>'
  );

  const pct = d.goals ? Math.round((d.goals_done / d.goals) * 100) : 0;
  $('#goal-card').innerHTML = `
    <h3>Goal completion</h3>
    <p style="font-size:2rem;font-weight:800;font-family:'Bricolage Grotesque',sans-serif;margin:6px 0">${pct}%</p>
    <div class="bar" style="margin-bottom:10px"><i style="width:${pct}%"></i></div>
    <p class="mut" style="font-size:.88rem;margin:0">${d.goals ? `${d.goals_done} of ${d.goals} goals completed.` : 'Add your first career goal to track progress here.'}</p>`;

  document.querySelectorAll('[data-quick-add]').forEach(btn => {
    btn.onclick = () => form(btn.dataset.quickAdd, null, true);
  });
}

/* ---------- Generic CRUD Page ---------- */
const fl = (M, k) => M.fields.find(f => f.k === k);

function modShell(k) {
  const M = MODS[k];
  return `
    <div class="row" style="justify-content:space-between;margin-bottom:14px">
      <div class="row" style="gap:10px">
        <h2 style="margin:0">${M.label}</h2>
        <span class="badge" id="mod-count">0 items</span>
      </div>
      <div class="row">
        <button type="button" class="btn ghost sm" id="exp-csv">Export CSV</button>
        <button type="button" class="btn" id="add">+ Add ${M.noun}</button>
      </div>
    </div>
    <div class="toolbar">
      <div class="toolbar-left">
        <input id="sq" type="search" placeholder="Search ${M.label.toLowerCase()}… (press /)" aria-label="Search">
        <select id="sort-by" aria-label="Sort items">
          <option value="newest">Sort: Newest</option>
          <option value="oldest">Sort: Oldest</option>
          <option value="az">Sort: A – Z</option>
        </select>
      </div>
    </div>
    <div class="filter-bar" id="filter-bar">
      ${M.filterOpts.map(o => `<button type="button" class="chip ${o === activeFilter ? 'act' : ''}" data-filter="${esc(o)}">${esc(o)}</button>`).join('')}
    </div>
    <div class="card tw">
      <table>
        <thead>
          <tr>
            ${M.cols.map(c => { const f = fl(M, c); return `<th>${f.h || f.l}</th>`; }).join('')}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody id="tb"><tr><td colspan="9" class="mut">Loading…</td></tr></tbody>
      </table>
    </div>`;
}

function getVisibleRows(k) {
  const M = MODS[k];
  let list = rows.slice();
  if (activeFilter !== 'All') {
    if (k === 'goals') {
      list = list.filter(r => activeFilter === 'Done' ? !!r.done : !r.done);
    } else {
      list = list.filter(r => String(r[M.filterKey]) === activeFilter);
    }
  }
  if (activeSort === 'oldest') {
    list.sort((a, b) => a.id - b.id);
  } else if (activeSort === 'az') {
    const firstKey = M.cols.find(c => c !== 'done') || M.cols[0];
    list.sort((a, b) => String(a[firstKey] || '').localeCompare(String(b[firstKey] || '')));
  } else {
    list.sort((a, b) => b.id - a.id);
  }
  return list;
}

function cell(k, f, r) {
  const v = r[f.k];
  if (k === 'courses' && f.k === 'hours') {
    const pct = Math.min(100, Math.round((v / Math.max(1, r.goal)) * 100));
    return `
      <div class="course-prog">
        <div class="bar"><i style="width:${pct}%"></i></div>
        <button type="button" class="btn ghost xs" data-plus="${r.id}" title="Add 1 completed hour">+1h</button>
      </div>
      <small class="mut">${v} of ${r.goal} hours (${pct}%)</small>`;
  }
  if (f.t === 'select') return `<span class="badge b-${String(v).toLowerCase().replace(/\s/g, '')}">${esc(v)}</span>`;
  if (f.t === 'check') return `<input type="checkbox" data-t="${r.id}" ${v ? 'checked' : ''} aria-label="Mark done">`;
  if (f.k === 'url') return /^https?:\/\//.test(v) ? `<a href="${esc(v)}" target="_blank" rel="noopener">Open link ↗</a>` : '<span class="mut">—</span>';
  return v === '' || v == null ? '<span class="mut">—</span>' : esc(v);
}

function renderTable(k) {
  const M = MODS[k];
  const visible = getVisibleRows(k);
  const q = ($('#sq') || {}).value || '';
  const cnt = $('#mod-count');
  if (cnt) cnt.textContent = `${visible.length} ${visible.length === 1 ? 'item' : 'items'}`;
  if (!visible.length) {
    $('#tb').innerHTML = `<tr><td colspan="9"><p class="mut" style="margin:6px 0">${q || activeFilter !== 'All' ? 'No matching records found.' : M.empty}</p></td></tr>`;
    return;
  }
  $('#tb').innerHTML = visible.map(r =>
    `<tr class="${k === 'goals' && r.done ? 'dn' : ''}">
      ${M.cols.map(c => `<td>${cell(k, fl(M, c), r)}</td>`).join('')}
      <td>
        <button type="button" class="btn ghost sm" data-e="${r.id}">Edit</button>
        <button type="button" class="btn ghost sm dg" data-d="${r.id}">Delete</button>
      </td>
    </tr>`
  ).join('');
}

async function loadMod(k) {
  const q = ($('#sq') || {}).value || '';
  const d = await api('list', null, '&m=' + k + '&q=' + encodeURIComponent(q));
  if (d.error) { toast(d.error); return; }
  rows = d.rows;
  renderTable(k);
}

function exportCSV(k) {
  const M = MODS[k];
  const visible = getVisibleRows(k);
  if (!visible.length) { toast('Nothing to export.'); return; }
  const keys = M.fields.map(f => f.k);
  const csvEsc = v => '"' + String(v ?? '').replace(/"/g, '""') + '"';
  const lines = [
    keys.map(csvEsc).join(','),
    ...visible.map(r => keys.map(key => csvEsc(r[key])).join(','))
  ];
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `skillnest-${k}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  toast(`Exported ${visible.length} ${M.noun}(s) to CSV.`);
}

function fld(f, v) {
  const base = `name="${f.k}" ${f.req ? 'required' : ''}`;
  const val = v ?? f.d ?? '';
  if (f.t === 'select') return `<label>${f.l}<select ${base}>${f.o.map(o => `<option ${o == val ? 'selected' : ''}>${o}</option>`).join('')}</select></label>`;
  if (f.t === 'area') return `<label>${f.l}<textarea ${base} rows="3">${esc(val)}</textarea></label>`;
  if (f.t === 'check') return `<label class="ck"><input type="checkbox" name="${f.k}" ${+val ? 'checked' : ''}>${f.l}</label>`;
  return `<label>${f.l}<input ${base} type="${f.t === 'number' ? 'number' : f.t === 'date' ? 'date' : 'text'}" ${f.t === 'number' ? 'min="0"' : ''} value="${esc(val)}"></label>`;
}

function openDlg(title, body, btn, fn, danger) {
  dlg.innerHTML = `<form id="df"><h3>${title}</h3>${body}<div class="err" id="de"></div><div class="row" style="justify-content:flex-end"><button type="button" class="btn ghost" id="dc">Cancel</button><button type="submit" class="btn ${danger ? 'danger' : ''}">${btn}</button></div></form>`;
  $('#dc').onclick = () => dlg.close();
  $('#df').onsubmit = async e => {
    e.preventDefault();
    const err = await fn(new FormData(e.target));
    if (err) $('#de').textContent = err;
    else dlg.close();
  };
  dlg.showModal();
}

const collect = (M, fd) => Object.fromEntries(M.fields.map(f => [f.k, f.t === 'check' ? (fd.get(f.k) ? 1 : 0) : fd.get(f.k)]));

function form(k, row, fromOverview = false) {
  const M = MODS[k];
  openDlg(
    row ? 'Edit ' + M.noun : 'Add ' + M.noun,
    M.fields.map(f => fld(f, row ? row[f.k] : undefined)).join(''),
    row ? 'Save changes' : 'Add ' + M.noun,
    async fd => {
      const d = await api(row ? 'update' : 'create', collect(M, fd), '&m=' + k + (row ? '&id=' + row.id : ''));
      if (d.error) return d.error;
      toast(row ? 'Changes saved.' : M.noun[0].toUpperCase() + M.noun.slice(1) + ' added.');
      if (fromOverview) loadOv();
      else loadMod(k);
    }
  );
}

function bindMod(k) {
  const M = MODS[k];
  $('#add').onclick = () => form(k, null);
  $('#exp-csv').onclick = () => exportCSV(k);

  let t;
  $('#sq').oninput = () => { clearTimeout(t); t = setTimeout(() => loadMod(k), 250); };
  $('#sort-by').onchange = e => { activeSort = e.target.value; renderTable(k); };
  $('#filter-bar').onclick = e => {
    const b = e.target.closest('[data-filter]');
    if (!b) return;
    activeFilter = b.dataset.filter;
    $('#filter-bar').querySelectorAll('.chip').forEach(c => c.classList.toggle('act', c === b));
    renderTable(k);
  };

  $('#tb').onclick = async e => {
    const plus = e.target.closest('[data-plus]');
    if (plus && k === 'courses') {
      const r = rows.find(x => x.id == plus.dataset.plus);
      if (!r) return;
      const nextHours = Number(r.hours) + 1;
      const nextStatus = nextHours >= Number(r.goal) ? 'Completed' : (r.status === 'Planned' ? 'In progress' : r.status);
      const d = await api('update', { ...r, hours: nextHours, status: nextStatus }, '&m=courses&id=' + r.id);
      if (d.error) return toast(d.error);
      toast(nextStatus === 'Completed' ? `🎉 Course completed (${nextHours}/${r.goal} hrs)!` : `+1 hour logged (${nextHours}/${r.goal} hrs).`);
      loadMod(k);
      return;
    }

    const b = e.target.closest('[data-e],[data-d]');
    if (!b) return;
    if (b.dataset.e) return form(k, rows.find(r => r.id == b.dataset.e));
    if (!confirm('Delete this ' + M.noun + '? This cannot be undone.')) return;
    const d = await api('delete', {}, '&m=' + k + '&id=' + b.dataset.d);
    if (d.error) return toast(d.error);
    toast(M.noun[0].toUpperCase() + M.noun.slice(1) + ' deleted.');
    loadMod(k);
  };

  $('#tb').onchange = async e => {
    const c = e.target.closest('[data-t]');
    if (!c) return;
    const r = rows.find(x => x.id == c.dataset.t);
    const d = await api('update', { ...r, done: c.checked ? 1 : 0 }, '&m=' + k + '&id=' + r.id);
    if (d.error) toast(d.error);
    else toast(c.checked ? 'Goal marked as done!' : 'Goal reopened.');
    loadMod(k);
  };

  loadMod(k);
}

/* ---------- Profile ---------- */
function profile() {
  return `
    <h2>Profile</h2>
    <div style="display:grid;gap:16px;max-width:520px">
      <form class="card" id="pf">
        <h3>Account details</h3>
        <label>Name<input id="pn" value="${esc(user.name)}" required></label>
        <label>Email<input id="pe" type="email" value="${esc(user.email)}" required></label>
        <label>Target role<select id="pr">${ROLES.map(r => `<option ${r == user.role ? 'selected' : ''}>${r}</option>`).join('')}</select></label>
        <div class="err" id="ps"></div>
        <button type="submit" class="btn">Save changes</button>
      </form>
      <form class="card" id="pw">
        <h3>Change password</h3>
        <label>Current password<input id="pc" type="password" autocomplete="current-password" required></label>
        <label>New password<input id="pn2" type="password" autocomplete="new-password" required></label>
        <div class="err" id="pm"></div>
        <button type="submit" class="btn">Update password</button>
      </form>
      <div class="card">
        <h3>Delete account</h3>
        <p class="mut">This permanently removes your account and all your courses, skills, projects, applications and goals.</p>
        <button type="button" class="btn danger" id="da">Delete my account</button>
      </div>
    </div>`;
}

function bindProfile() {
  $('#pf').onsubmit = async e => {
    e.preventDefault();
    const d = await api('profile', { name: $('#pn').value, email: $('#pe').value, role: $('#pr').value });
    const m = $('#ps');
    m.className = 'err';
    if (d.error) { m.textContent = d.error; return; }
    user = d.user;
    m.className = 'err ok';
    m.textContent = 'Saved.';
    toast('Profile updated.');
  };
  $('#pw').onsubmit = async e => {
    e.preventDefault();
    const d = await api('password', { current: $('#pc').value, new: $('#pn2').value });
    const m = $('#pm');
    if (d.error) { m.className = 'err'; m.textContent = d.error; return; }
    m.className = 'err ok';
    m.textContent = 'Password updated.';
    $('#pc').value = $('#pn2').value = '';
    toast('Password updated.');
  };
  $('#da').onclick = () => openDlg(
    'Delete account',
    '<p class="mut">Enter your password to confirm. This cannot be undone.</p><label>Password<input name="password" type="password" required></label>',
    'Delete account',
    async fd => {
      const d = await api('delete_account', { password: fd.get('password') });
      if (d.error) return d.error;
      user = null;
      nav('home');
      render();
      toast('Account deleted.');
    },
    true
  );
}

/* ---------- Global Interactive Handlers ---------- */
document.addEventListener('click', e => {
  const toggleBtn = e.target.closest('[data-theme-toggle],[data-theme-icon]');
  if (toggleBtn) {
    applyTheme(theme === 'dark' ? 'light' : 'dark');
    toast(theme === 'dark' ? 'Dark mode enabled' : 'Light mode enabled');
    return;
  }

  const rm = e.target.closest('[data-roadmap]');
  if (rm) { showRoadmapModal(rm.dataset.roadmap); return; }

  const sc = e.target.closest('[data-open-shortcuts]');
  if (sc) { showShortcutsModal(); return; }

  const lg = e.target.closest('[data-legal]');
  if (lg) { showLegalModal(lg.dataset.legal); return; }

  const cp = e.target.closest('[data-copy-email]');
  if (cp) {
    const email = cp.dataset.copyEmail;
    if (navigator.clipboard) navigator.clipboard.writeText(email).catch(() => {});
    toast('Email copied: ' + email);
    return;
  }

  const topScroll = e.target.closest('[data-scroll-top],#btt');
  if (topScroll) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }

  const tab = e.target.closest('[data-hero-tab]');
  if (tab) {
    heroTab = tab.dataset.heroTab;
    document.querySelectorAll('[data-hero-tab]').forEach(c => c.classList.toggle('act', c === tab));
    const box = $('#hero-preview');
    if (box) box.innerHTML = renderHeroPreview();
    return;
  }

  const faqBtn = e.target.closest('.faq-q');
  if (faqBtn) {
    const item = faqBtn.closest('.faq-item');
    const isOpen = item.classList.toggle('open');
    faqBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  }
});

document.addEventListener('submit', e => {
  if (e.target && e.target.id === 'nl-form') {
    e.preventDefault();
    const input = $('#nl-email');
    const msg = $('#nl-msg');
    const email = (input.value || '').trim();
    if (!/\S+@\S+\.\S+/.test(email)) {
      msg.className = 'nl-msg err';
      msg.textContent = 'Please enter a valid email address.';
      return;
    }
    try { localStorage.setItem('skillnest_newsletter', email); } catch (err) {}
    msg.className = 'nl-msg ok';
    msg.textContent = '✓ Subscribed with ' + email;
    toast('Subscribed to weekly career tips!');
  }
});

document.addEventListener('keydown', e => {
  if (dlg.open) return;
  const tag = (e.target && e.target.tagName) || '';
  const typing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(tag);
  if (typing) return;

  if (e.key === '?') {
    e.preventDefault();
    showShortcutsModal();
  } else if (e.key.toLowerCase() === 'd' && !e.ctrlKey && !e.metaKey && !e.altKey) {
    applyTheme(theme === 'dark' ? 'light' : 'dark');
    toast(theme === 'dark' ? 'Dark mode enabled' : 'Light mode enabled');
  } else if (e.key === '/' && MODS[currentPage]) {
    e.preventDefault();
    const sq = $('#sq');
    if (sq) sq.focus();
  } else if (e.key.toLowerCase() === 'n' && MODS[currentPage] && !e.ctrlKey && !e.metaKey) {
    e.preventDefault();
    form(currentPage, null);
  }
});

window.addEventListener('scroll', () => {
  if (btt) btt.classList.toggle('show', window.scrollY > 240);
}, { passive: true });

/* ---------- Router ---------- */
function render() {
  let h = (location.hash || '#home').slice(1);
  const ok = h === 'home' || h === 'login' || NAV.some(n => n[0] === h);
  if (!ok) h = 'home';
  if (h !== 'home' && h !== 'login' && !user) h = 'login';
  if (h === 'login' && user) h = 'overview';

  if (h !== currentPage) {
    activeFilter = 'All';
    activeSort = 'newest';
  }
  currentPage = h;

  if (h === 'home') root.innerHTML = home();
  else if (h === 'login') root.innerHTML = login();
  else root.innerHTML = shell(h, h === 'overview' ? overview() : h === 'profile' ? profile() : modShell(h));

  if (h === 'login') {
    $('#sw').onclick = e => { e.preventDefault(); mode = mode === 'login' ? 'register' : 'login'; render(); };
    $('#lf').onsubmit = async ev => {
      ev.preventDefault();
      const r = mode === 'register';
      const eVal = $('#le').value.trim();
      const pVal = $('#lp').value;
      const nVal = r ? $('#ln').value.trim() : '';
      if (!/\S+@\S+\.\S+/.test(eVal) || pVal.length < 6 || (r && !nVal)) {
        $('#er').textContent = r
          ? 'Enter your name, a valid email and a password of 6+ characters.'
          : 'Enter a valid email and a password of 6+ characters.';
        return;
      }
      const d = await api(mode, r ? { name: nVal, email: eVal, password: pVal } : { email: eVal, password: pVal });
      if (d.error) { $('#er').textContent = d.error; return; }
      await boot();
      nav('overview');
      toast(r ? 'Account created! Welcome to SkillNest.' : 'Welcome back!');
    };
  }

  if (h !== 'home' && h !== 'login') {
    $('#lo').onclick = async ev => {
      ev.preventDefault();
      await api('logout', {});
      user = null;
      nav('home');
      render();
      toast('Logged out.');
    };
    if (h === 'overview') loadOv();
    else if (h === 'profile') bindProfile();
    else bindMod(h);
  }

  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
boot();
})();
