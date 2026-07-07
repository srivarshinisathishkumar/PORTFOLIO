// ==========================================================================
// Sri Varshini S — Portfolio interactivity
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------- THEME TOGGLE ---------------- */
  const body = document.body;
  const themeToggle = document.getElementById('themeToggle');
  const iconMoon = document.getElementById('iconMoon');
  const iconSun = document.getElementById('iconSun');

  let savedTheme = 'dark';
  try { savedTheme = window.localStorage.getItem('portfolio-theme') || 'dark'; } catch(e) {}
  setTheme(savedTheme);

  themeToggle.addEventListener('click', () => {
    const next = body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try { window.localStorage.setItem('portfolio-theme', next); } catch(e) {}
  });

  function setTheme(theme){
    body.setAttribute('data-theme', theme);
    iconMoon.style.display = theme === 'dark' ? 'none' : 'block';
    iconSun.style.display = theme === 'dark' ? 'block' : 'none';
  }

  /* ---------------- MOBILE SIDEBAR ---------------- */
  const sidebar = document.getElementById('sidebar');
  const menuToggle = document.getElementById('menuToggle');
  const backdrop = document.getElementById('sidebarBackdrop');

  function closeSidebar(){
    sidebar.classList.remove('open');
    backdrop.classList.remove('open');
  }
  menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    backdrop.classList.toggle('open');
  });
  backdrop.addEventListener('click', closeSidebar);

  /* ---------------- NAVIGATION (tabs, file tree, activity bar) ---------------- */
  const sections = document.querySelectorAll('.code-section');
  const tabs = document.querySelectorAll('.tab');
  const fileNodes = document.querySelectorAll('.file-node');
  const activityIcons = document.querySelectorAll('.activity-icon');
  const breadcrumb = document.getElementById('breadcrumb');
  const statusSection = document.getElementById('statusSection');
  const editorScroll = document.getElementById('editorScroll');

  const labelMap = {
    hero: 'Hero.jsx', about: 'About.md', skills: 'Skills.json',
    projects: 'Projects.jsx', experience: 'Experience.md',
    education: 'Education.md', contact: 'Contact.js'
  };

  function goTo(targetId){
    const el = document.getElementById(targetId);
    if(!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    closeSidebar();
  }

  document.querySelectorAll('[data-target]').forEach(node => {
    node.addEventListener('click', (e) => {
      const target = node.getAttribute('data-target');
      if(target){
        if (node.tagName === 'A' && node.getAttribute('href') && node.getAttribute('href').startsWith('#')) {
          e.preventDefault();
        }
        goTo(target);
      }
    });
  });

  function setActive(targetId){
    tabs.forEach(t => {
      const isActive = t.getAttribute('data-target') === targetId;
      t.classList.toggle('active', isActive);
      t.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });
    fileNodes.forEach(f => f.classList.toggle('active-file', f.getAttribute('data-target') === targetId));
    activityIcons.forEach(a => a.classList.toggle('active', a.getAttribute('data-target') === targetId));
    breadcrumb.textContent = `portfolio > src > ${labelMap[targetId] || targetId}`;
    statusSection.textContent = labelMap[targetId] || targetId;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting && entry.intersectionRatio > 0.35){
        setActive(entry.target.id);
        if(entry.target.id === 'skills') animateSkillBars();
      }
    });
  }, { root: editorScroll, threshold: [0.35] });
  sections.forEach(s => observer.observe(s));

  /* ---------------- SKILLS DATA ---------------- */
  const skillsData = [
    {
      category: 'Languages',
      items: [
        { name: 'JavaScript (ES6+)', level: 85 },
        { name: 'Java', level: 80 },
        { name: 'HTML5 / CSS3', level: 90 },
        { name: 'SQL (MySQL)', level: 75 },
      ]
    },
    {
      category: 'Frameworks & Libraries',
      items: [
        { name: 'React.js', level: 82 },
        { name: 'Vite', level: 78 },
        { name: 'Node.js', level: 65 },
        { name: 'Bootstrap', level: 80 },
      ]
    },
    {
      category: 'Tools & Platforms',
      items: [
        { name: 'Git & GitHub', level: 85 },
        { name: 'VS Code', level: 92 },
        { name: 'Vercel', level: 80 },
        { name: 'Electron / electron-builder', level: 70 },
      ]
    },
  ];
  const softSkills = ['Problem-solving', 'Teamwork', 'Technical Communication', 'Agile / Iterative Development', 'Debugging', 'Requirement Analysis'];

  const skillsGrid = document.getElementById('skillsGrid');
  skillsData.forEach(group => {
    const wrap = document.createElement('div');
    wrap.className = 'skill-category';
    wrap.innerHTML = `<p class="skill-category-title">"${group.category}":</p>` +
      group.items.map(s => `
        <div class="skill-item" data-level="${s.level}">
          <div class="skill-name-row"><span>${s.name}</span><span>${s.level}%</span></div>
          <div class="skill-bar-track"><div class="skill-bar-fill"></div></div>
        </div>`).join('');
    skillsGrid.appendChild(wrap);
  });
  const softWrap = document.createElement('div');
  softWrap.className = 'skill-category';
  softWrap.innerHTML = `<p class="skill-category-title">"Soft Skills":</p>
    <div class="soft-skill-tags">${softSkills.map(s => `<span class="soft-tag">${s}</span>`).join('')}</div>`;
  skillsGrid.appendChild(softWrap);

  let skillsAnimated = false;
  function animateSkillBars(){
    if(skillsAnimated) return;
    skillsAnimated = true;
    document.querySelectorAll('.skill-item').forEach(item => {
      const fill = item.querySelector('.skill-bar-fill');
      const level = item.getAttribute('data-level');
      requestAnimationFrame(() => { fill.style.width = level + '%'; });
    });
  }

  /* ---------------- PROJECTS DATA ---------------- */
  const projects = [
    {
      title: 'AI Mock Interview Coach',
      year: '2026',
      problem: 'Job seekers rarely get real-time, structured feedback while practicing interview answers on their own.',
      tech: ['React', 'Vite', 'JavaScript', 'localStorage'],
      achievements: [
        'Designed and deployed a full-stack interview-prep platform with a responsive, component-based frontend.',
        'Built a rule-based AI feedback engine that evaluates responses and gives real-time coaching.',
        'Implemented persistent client-side storage to track progress and session history across visits.',
        'Owns the full deployment lifecycle — live on Vercel with source control on GitHub.'
      ],
      github: 'https://github.com/srivarshinisathishkumar/ai-interview-coach',
      demo: 'https://ai-mock-interview-coach-six.vercel.app'
    },
    {
      title: 'Daily Habit Tracker (LillyTracker)',
      year: '2026',
      problem: 'Most habit trackers are web-only and don\u2019t give a fast, native desktop experience for daily logging.',
      tech: ['Electron', 'HTML', 'CSS', 'JavaScript', 'electron-builder'],
      achievements: [
        'Built a cross-platform desktop habit tracker with weekly goal grids and progress percentages.',
        'Designed an intuitive UI with editable daily rows and per-day completion tracking.',
        'Implemented local data persistence and per-cell note logging.',
        'Packaged the app as a standalone Windows executable using electron-builder.'
      ],
      github: '#',
      demo: null
    }
  ];

  const projectCards = document.getElementById('projectCards');
  projects.forEach(p => {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.innerHTML = `
      <div class="project-card-header">
        <h3 class="project-title">${p.title}</h3>
        <span class="project-year">${p.year}</span>
      </div>
      <p class="project-problem">${p.problem}</p>
      <div class="project-tech">${p.tech.map(t => `<span class="tech-pill">${t}</span>`).join('')}</div>
      <ul class="project-achievements">${p.achievements.map(a => `<li>${a}</li>`).join('')}</ul>
      <div class="project-links">
        ${p.github && p.github !== '#' ? `<a href="${p.github}" target="_blank" rel="noopener">GitHub ↗</a>` : ''}
        ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener">Live Demo ↗</a>` : ''}
      </div>`;
    projectCards.appendChild(card);
  });

  /* ---------------- STATUS BAR CLOCK ---------------- */
  const clockEl = document.getElementById('statusClock');
  function updateClock(){
    const now = new Date();
    clockEl.textContent = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  }
  updateClock();
  setInterval(updateClock, 30000);

  /* ---------------- SCROLL TO TOP ---------------- */
  document.getElementById('scrollTop').addEventListener('click', () => {
    editorScroll.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------------- CONTACT FORM ---------------- */
  const form = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    if(!name || !email || !message){
      formStatus.textContent = 'Please fill in every field.';
      formStatus.style.color = 'var(--accent-warn)';
      return;
    }
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:Varshinisrisv@gmail.com?subject=${subject}&body=${body}`;
    formStatus.textContent = 'Opening your email app…';
    formStatus.style.color = 'var(--accent-green)';
    form.reset();
  });

});