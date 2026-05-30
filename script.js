/* ===========================
   Vikash Kumar Jha — Portfolio
   =========================== */
(() => {
  'use strict';

  // ---- Loader ----
  window.addEventListener('load', () => {
    setTimeout(() => document.getElementById('loader').classList.add('hide'), 600);
  });

  // ---- Year ----
  document.getElementById('year').textContent = new Date().getFullYear();

  // ---- Custom cursor ----
  const cursor = document.getElementById('cursor');
  const cdot = document.getElementById('cursorDot');
  let mx = 0, my = 0, cx = 0, cy = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; cdot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`; });
  const animCursor = () => {
    cx += (mx - cx) * .18; cy += (my - cy) * .18;
    cursor.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`;
    requestAnimationFrame(animCursor);
  };
  animCursor();
  document.querySelectorAll('a,button,.tilt,.copy-card,input,textarea,summary').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('grow'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('grow'));
  });

  // ---- Scroll progress + Nav scrolled ----
  const sp = document.getElementById('scrollProgress');
  const nav = document.getElementById('nav');
  const toTop = document.getElementById('toTop');
  window.addEventListener('scroll', () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    sp.style.width = (window.scrollY / h * 100) + '%';
    nav.classList.toggle('scrolled', window.scrollY > 40);
    toTop.classList.toggle('show', window.scrollY > 500);
  }, { passive: true });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // ---- Mobile menu ----
  const burger = document.getElementById('burger');
  const links = document.getElementById('navLinks');
  burger.addEventListener('click', () => links.classList.toggle('open'));
  links.addEventListener('click', e => { if (e.target.tagName === 'A') links.classList.remove('open'); });

  // ---- Active nav on scroll ----
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = [...document.querySelectorAll('section[id]')];
  const setActive = () => {
    const y = window.scrollY + 120;
    let cur = sections[0]?.id;
    for (const s of sections) if (s.offsetTop <= y) cur = s.id;
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
  };
  window.addEventListener('scroll', setActive, { passive: true });

  // ---- Theme toggle ----
  const themeBtn = document.getElementById('themeToggle');
  const stored = localStorage.getItem('theme');
  if (stored) document.documentElement.setAttribute('data-theme', stored);
  themeBtn.addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme') === 'light' ? '' : 'light';
    if (cur) document.documentElement.setAttribute('data-theme', cur);
    else document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('theme', cur);
  });

  // ---- Typing animation ----
  const phrases = ['scalable web apps.', 'beautiful interfaces.', 'developer experiences.', 'production-grade products.'];
  const typed = document.getElementById('typed');
  let pi = 0, ci = 0, del = false;
  const type = () => {
    const word = phrases[pi];
    typed.textContent = word.slice(0, ci);
    if (!del && ci < word.length) { ci++; setTimeout(type, 70); }
    else if (del && ci > 0) { ci--; setTimeout(type, 35); }
    else { del = !del; if (!del) pi = (pi + 1) % phrases.length; setTimeout(type, del ? 1500 : 400); }
  };
  type();

  // ---- Reveal on scroll ----
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // ---- Animated counters ----
  const counters = document.querySelectorAll('[data-count]');
  const co = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target;
      const target = +el.dataset.count;
      const dur = 1400; const start = performance.now();
      const tick = t => {
        const p = Math.min((t - start) / dur, 1);
        el.textContent = Math.floor(target * (1 - Math.pow(1 - p, 3))) + (target >= 100 ? '+' : '');
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      co.unobserve(el);
    });
  }, { threshold: .4 });
  counters.forEach(c => co.observe(c));

  // ---- Skills filter ----
  document.querySelectorAll('.filter-row .chip').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-row .chip').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      document.querySelectorAll('.skill-card').forEach(c => c.classList.toggle('hide', f !== 'all' && c.dataset.cat !== f));
    });
  });

  // ---- Magnetic buttons ----
  document.querySelectorAll('.magnetic').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      el.style.transform = `translate(${x * .25}px,${y * .35}px)`;
    });
    el.addEventListener('mouseleave', () => el.style.transform = '');
  });

  // ---- Tilt ----
  document.querySelectorAll('.tilt').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
    });
    el.addEventListener('mouseleave', () => el.style.transform = '');
  });

  // ---- Copy to clipboard ----
  const toast = document.getElementById('toast');
  const showToast = (msg = 'Copied!') => { toast.textContent = msg; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 1600); };
  document.querySelectorAll('.copy-card').forEach(el => {
    el.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(el.dataset.copy); showToast('✓ Copied ' + el.dataset.copy); }
      catch { showToast('Copy failed'); }
    });
  });

  // ---- Contact form ----
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', e => {
    e.preventDefault();
    document.getElementById('formSuccess').classList.add('show');
    form.reset();
    setTimeout(() => document.getElementById('formSuccess').classList.remove('show'), 4000);
  });

  // ---- Command palette ----
  const cmdk = document.getElementById('cmdk');
  const cmdkInput = document.getElementById('cmdkInput');
  const cmdkList = document.getElementById('cmdkList');
  const commands = [
    { label: '→ Go to Home', action: () => location.hash = '#home' },
    { label: '→ Go to About', action: () => location.hash = '#about' },
    { label: '→ Go to Skills', action: () => location.hash = '#skills' },
    { label: '→ Go to Projects', action: () => location.hash = '#projects' },
    { label: '→ Go to Experience', action: () => location.hash = '#experience' },
    { label: '→ Go to Certifications', action: () => location.hash = '#certs' },
    { label: '→ Go to Coding', action: () => location.hash = '#coding' },
    { label: '→ Go to Contact', action: () => location.hash = '#contact' },
    { label: '⎋ Open GitHub', action: () => open('https://github.com/jhavikash01', '_blank') },
    { label: '⎋ Open LeetCode', action: () => open('https://leetcode.com/u/jhavikash_01/', '_blank') },
    { label: '⎋ Open GeeksforGeeks', action: () => open('https://www.geeksforgeeks.org/profile/vikashkumalgei', '_blank') },
    { label: '◐ Toggle theme', action: () => themeBtn.click() },
  ];
  let sel = 0;
  const renderCmdk = () => {
    const q = cmdkInput.value.toLowerCase();
    const list = commands.filter(c => c.label.toLowerCase().includes(q));
    cmdkList.innerHTML = list.map((c, i) => `<li class="${i === sel ? 'sel' : ''}" data-i="${i}">${c.label}</li>`).join('');
    cmdkList.querySelectorAll('li').forEach(li => li.addEventListener('click', () => { list[+li.dataset.i].action(); closeCmdk(); }));
    return list;
  };
  const openCmdk = () => { cmdk.classList.add('open'); sel = 0; cmdkInput.value = ''; renderCmdk(); setTimeout(() => cmdkInput.focus(), 50); };
  const closeCmdk = () => cmdk.classList.remove('open');
  document.getElementById('cmdkBtn').addEventListener('click', openCmdk);
  cmdk.addEventListener('click', e => { if (e.target === cmdk) closeCmdk(); });
  cmdkInput.addEventListener('input', () => { sel = 0; renderCmdk(); });
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); cmdk.classList.contains('open') ? closeCmdk() : openCmdk(); }
    if (!cmdk.classList.contains('open')) return;
    const list = renderCmdk();
    if (e.key === 'Escape') closeCmdk();
    if (e.key === 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % list.length; renderCmdk(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + list.length) % list.length; renderCmdk(); }
    if (e.key === 'Enter') { list[sel]?.action(); closeCmdk(); }
  });

  // ---- Particles ----
  const cv = document.getElementById('particles');
  const ctx = cv.getContext('2d');
  let W, H, parts;
  const resize = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; };
  resize(); addEventListener('resize', resize);
  const COUNT = innerWidth < 700 ? 35 : 70;
  parts = Array.from({ length: COUNT }, () => ({
    x: Math.random() * W, y: Math.random() * H,
    vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3,
    r: Math.random() * 1.6 + .4
  }));
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    for (const p of parts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      ctx.fillStyle = 'rgba(6,182,212,.5)';
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }
    for (let i = 0; i < parts.length; i++) {
      for (let j = i + 1; j < parts.length; j++) {
        const dx = parts[i].x - parts[j].x, dy = parts[i].y - parts[j].y;
        const d = dx * dx + dy * dy;
        if (d < 14000) {
          ctx.strokeStyle = `rgba(139,92,246,${.18 - d / 80000})`;
          ctx.lineWidth = .5;
          ctx.beginPath(); ctx.moveTo(parts[i].x, parts[i].y); ctx.lineTo(parts[j].x, parts[j].y); ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  };
  draw();
})();
